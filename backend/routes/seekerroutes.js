
import express from "express";
import Shelter from "../models/sheltermodel.js";
import ConnectionRequest from "../models/connectionrequest.js";
import { protect, authorize } from "../middlewares/authmiddleware.js";

const seekerRoutes = express.Router();

seekerRoutes.get("/listings", protect, authorize("seeker"), async (req, res) => {
  try {
    const { availability, location, rules } = req.query;
    const query = {};

    if (availability !== undefined) {
      query.availability = availability === "true";
    }

    if (location) {
      query.location = { $regex: location, $options: "i" };
    }

    if (rules) {
      const ruleArray = rules.split(",");
      query.rules = { $in: ruleArray };
    }

    const shelters = await Shelter.find(query).select("-requests"); // Hide internal request info
    res.json(shelters);
  } catch (error) {
    console.error("Error fetching shelters:", error);
    res.status(500).json({ message: "Error fetching shelters", error });
  }
});

/**
 * ➤ Send connection request to a shelter
 * Body: { shelterId, message }
 */
seekerRoutes.post("/connect", protect, authorize("seeker"), async (req, res) => {
  try {
    const { shelterId, message } = req.body;
    console.log("check for shelterId:",req.body);

    const shelter = await Shelter.findById(shelterId);
    if (!shelter) {
      return res.status(404).json({ message: "Shelter not found" });
    }

    const existingRequest = await ConnectionRequest.findOne({
      seeker: req.user.id,
      shelter: shelterId,
      status: "pending",
    });

    if (existingRequest) {
      return res.status(400).json({
        message: "You have already sent a request to this shelter which is pending",
      });
    }

    const newRequest = new ConnectionRequest({
      seeker: req.user.id,
      shelter: shelterId,
      message: message || "",
    });

    await newRequest.save();

    res.status(200).json({ message: "Connection request sent successfully" });
  } catch (error) {
    console.error("Error sending connection request:", error);
    res.status(500).json({ message: "Error sending connection request", error });
  }
});



seekerRoutes.get("/request-status/:shelterId", protect, authorize("seeker"), async (req, res) => {
  try {
    const seekerId = req.user._id;
    const shelterId = req.params.shelterId;

    // console.log("Checking request for seeker:", seekerId, "shelter:", shelterId);

    const existingRequest = await ConnectionRequest.findOne({
      seeker: seekerId,
      shelter: shelterId,
    });

    // console.log("Found request:", existingRequest);

    // Instead of sending 404
    return res.status(200).json({
      status: existingRequest ? existingRequest.status : null,
    });
  } catch (error) {
    console.error("Error checking request status:", error);
    res.status(500).json({ message: "Error checking request status" });
  }
});


export default seekerRoutes;
