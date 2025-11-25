import express from "express";
import User from "../models/usermodel.js";
import { protect } from "../middlewares/authmiddleware.js";

const organisationRoutes = express.Router();

organisationRoutes.get("/", protect, async (req, res) => {
  try {
    const orgs = await User.find({ role: "organisation" }).select(
      "organisationName location lat lng"
    );

    const formatted = orgs.map((org) => ({
      id: org._id,
      name: org.organisationName,
      location: org.location,
      lat: org.lat,
      lng: org.lng,
    }));

    res.json(formatted);
  } catch (err) {
    console.error("Error fetching organisations:", err);
    res.status(500).json({ message: "Server error" });
  }
});

export default organisationRoutes;

