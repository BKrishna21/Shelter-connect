
import express from "express";
import Shelter from "../models/sheltermodel.js";
import ConnectionRequest from "../models/connectionrequest.js";
import { protect, authorize } from "../middlewares/authmiddleware.js"; 

const shelterRoutes = express.Router();

shelterRoutes.post("/", protect, authorize("organisation"), async (req, res) => {
  try {
    const { title, description, location, capacity, rules, availability } = req.body;

    if (!location || !location.lat || !location.lng) {
      return res.status(400).json({ message: "Location with lat and lng is required" });
    }

    const shelter = new Shelter({
      provider: req.user.id,
      title,
      description,
      location,
      capacity,
      rules,
      availability,
    });

    const savedShelter = await shelter.save();
    res.status(201).json(savedShelter);
  } catch (error) {
    res.status(500).json({ message: "Error creating shelter", error });
  }
});

shelterRoutes.get("/my", protect, authorize("organisation"), async (req, res) => {
  try {
    const shelters = await Shelter.find({ provider: req.user.id });
    res.json(shelters);
  } catch (error) {
    res.status(500).json({ message: "Error fetching shelters", error });
  }
});

shelterRoutes.put("/:id", protect, authorize("organisation"), async (req, res) => {
  try {
    const shelter = await Shelter.findById(req.params.id);

    if (!shelter) {
      return res.status(404).json({ message: "Shelter not found" });
    }

    if (shelter.provider.toString() !== req.user.id.toString()) {
      return res.status(401).json({ message: "Not authorized to edit this shelter" });
    }

    const { location: newLocation, ...otherUpdates } = req.body;

    if (newLocation && (!newLocation.lat || !newLocation.lng)) {
      return res.status(400).json({ message: "Location with lat and lng is required" });
    }

    const updatedShelter = await Shelter.findByIdAndUpdate(
      req.params.id,
      { ...otherUpdates, ...(newLocation ? { location: newLocation } : {}) },
      { new: true }
    );

    res.json(updatedShelter);
  } catch (error) {
    res.status(500).json({ message: "Error updating shelter", error });
  }
});

shelterRoutes.delete("/:id", protect, authorize("organisation"), async (req, res) => {
  try {
    const shelter = await Shelter.findById(req.params.id);

    if (!shelter) {
      return res.status(404).json({ message: "Shelter not found" });
    }

    if (shelter.provider.toString() !== req.user.id.toString()) {
      return res.status(401).json({ message: "Not authorized to delete this shelter" });
    }

    await shelter.deleteOne();
    res.json({ message: "Shelter deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting shelter", error });
  }
});

/**
 * ➤ Get all connection requests for a specific shelter
 */
shelterRoutes.get("/:id/requests", protect, authorize("organisation"), async (req, res) => {
  try {
    const shelter = await Shelter.findById(req.params.id);

    if (!shelter) {
      return res.status(404).json({ message: "Shelter not found" });
    }

    if (shelter.provider.toString() !== req.user.id.toString()) {
      return res.status(401).json({ message: "Not authorized to view requests" });
    }

    const requests = await ConnectionRequest.find({ shelter: req.params.id })
      .populate("seeker", "name email")
      .sort({ createdAt: -1 });

    res.json(requests);
  } catch (error) {
    res.status(500).json({ message: "Error fetching requests", error });
  }
});

/**
 * ➤ Accept a connection request
 * Body: none
 */
shelterRoutes.post("/requests/:requestId/accept", protect, authorize("organisation"), async (req, res) => {
  try {
    const request = await ConnectionRequest.findById(req.params.requestId).populate("shelter");

    if (!request) {
      return res.status(404).json({ message: "Connection request not found" });
    }

    // Check that logged-in user owns the shelter to which request belongs
    if (request.shelter.provider.toString() !== req.user.id.toString()) {
      return res.status(401).json({ message: "Not authorized to accept this request" });
    }

    if (request.status !== "pending") {
      return res.status(400).json({ message: `Request is already ${request.status}` });
    }

    request.status = "accepted";
    request.respondedAt = new Date();
    await request.save();

    // TODO: Send notification/email to seeker if implemented


    res.json({ message: "Connection request accepted", request });
  } catch (error) {
    console.error("Error accepting request:", error);
    res.status(500).json({ message: "Error accepting request", error });
  }
});

/**
 * ➤ Reject a connection request
 * Body: none
 */
shelterRoutes.post("/requests/:requestId/reject", protect, authorize("organisation"), async (req, res) => {
  try {
    const request = await ConnectionRequest.findById(req.params.requestId).populate("shelter");

    if (!request) {
      return res.status(404).json({ message: "Connection request not found" });
    }

    if (request.shelter.provider.toString() !== req.user.id.toString()) {
      return res.status(401).json({ message: "Not authorized to reject this request" });
    }

    if (request.status !== "pending") {
      return res.status(400).json({ message: `Request is already ${request.status}` });
    }

    request.status = "rejected";
    request.respondedAt = new Date();
    await request.save();

    // TODO: Send notification/email to seeker if implemented

    res.json({ message: "Connection request rejected", request });
  } catch (error) {
    console.error("Error rejecting request:", error);
    res.status(500).json({ message: "Error rejecting request", error });
  }
});

/**
 * ➤ Get all connection requests for all shelters owned by the provider
 */
shelterRoutes.get("/connection-requests", protect, authorize("organisation"), async (req, res) => {
  try {
    // Find all shelters owned by this provider
    const shelters = await Shelter.find({ provider: req.user.id }).select("_id");
    const shelterIds = shelters.map(shelter => shelter._id);

    // Find all connection requests for those shelters
    const requests = await ConnectionRequest.find({ shelter: { $in: shelterIds } })
      .populate("seeker", "name email")
      .populate("shelter", "title location")
      .sort({ createdAt: -1 });

    res.json(requests);
  } catch (error) {
    console.error("Error fetching connection requests:", error);
    res.status(500).json({ message: "Error fetching connection requests", error });
  }
});

/**
 * ➤ Get all incoming connection requests for all shelters of the organisation
 * GET /api/shelters/requests/incoming
 */
shelterRoutes.get(
  "/requests/incoming",
  protect,
  authorize("organisation"),
  async (req, res) => {
    try {
      // Find all shelters for this organisation
      const shelters = await Shelter.find({ provider: req.user.id }).select("_id");
      const shelterIds = shelters.map((shelter) => shelter._id);

      // Find all pending requests for those shelters
      const requests = await ConnectionRequest.find({
        shelter: { $in: shelterIds },
        status: "pending",
      })
        .populate("seeker", "name email")
        .populate("shelter", "title location")
        .sort({ createdAt: -1 });

      res.json(requests);
    } catch (error) {
      console.error("Error fetching incoming requests:", error);
      res.status(500).json({ message: "Error fetching incoming requests", error });
    }
  }
);

export default shelterRoutes;

