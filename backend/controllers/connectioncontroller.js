
import ConnectionRequest from "../models/connectionrequest.js";
import Shelter from "../models/sheltermodel.js";


// Send a connection request from seeker to shelter
export const sendConnectionRequest = async (req, res) => {
  try {
    const { shelterId, message } = req.body;
    const seekerId = req.user._id;

    const existing = await ConnectionRequest.findOne({
      seeker: seekerId,
      shelter: shelterId,
      status: "pending",
    });

    if (existing) {
      return res.status(400).json({ message: "Request already sent." });
    }

    const request = await ConnectionRequest.create({
      seeker: seekerId,
      shelter: shelterId,
      message,
    });

    res.status(201).json({ message: "Connection request sent.", request });
  } catch (err) {
    console.error("Error sending request:", err);
    res.status(500).json({ message: "Failed to send request." });
  }
};

// Get all connection requests for shelters owned by logged-in provider
export const getShelterRequests = async (req, res) => {
  try {
    const providerId = req.user._id;

    // Find shelters owned by this provider
    const shelters = await Shelter.find({ provider: providerId });
    const shelterIds = shelters.map((s) => s._id);

    // Get all requests for these shelters
    const requests = await ConnectionRequest.find({ shelter: { $in: shelterIds } })
      .populate("seeker", "-password -__v")
      .populate("shelter", "-__v");

    res.status(200).json(requests);
  } catch (err) {
    console.error("Error fetching requests:", err);
    res.status(500).json({ message: "Failed to fetch requests." });
  }
};

// Accept or reject a connection request
export const respondToRequest = async (req, res) => {
  try {
    const { requestId } = req.params;
    const { status } = req.body;

    if (!["accepted", "rejected"].includes(status)) {
      return res.status(400).json({ message: "Invalid status value." });
    }

    const request = await ConnectionRequest.findById(requestId).populate("seeker");

    if (!request) {
      return res.status(404).json({ message: "Request not found." });
    }

    request.status = status;
    request.respondedAt = new Date();
    await request.save();

    // TODO: Send email notification to seeker if desired

    res.status(200).json({ message: `Request ${status}.`, request });
  } catch (err) {
    console.error("Error responding to request:", err);
    res.status(500).json({ message: "Failed to respond to request." });
  }
};
