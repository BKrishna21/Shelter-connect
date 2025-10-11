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
    // organisation-specific fields (optional)
    organisationName: { type: String },
    location: { type: String },

    // Add other profile fields as needed, e.g., verified, profileImageUrl, etc.
  },
  { timestamps: true }
);

const User = mongoose.model("User", userSchema);

export default User;
