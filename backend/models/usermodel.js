
import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true },
    role: {
      type: String,
      enum: ["seeker", "provider", "organisation", "admin"],
      default: "seeker",
    },
    contact: { type: String },

    // Organisation-specific fields
    organisationName: { type: String },
    location: { type: String },

    // 📍 Geo-coordinates (only used if role === 'organisation')
    lat: { type: Number },
    lng: { type: Number },
  },
  { timestamps: true }
);

const User = mongoose.model("User", userSchema);

export default User;
