
import mongoose from "mongoose";

const shelterSchema = new mongoose.Schema(
  {
    provider: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
    },
    location: {
      lat: {
        type: Number,
        required: true,
      },
      lng: {
        type: Number,
        required: true,
      },
      address: {
        type: String,
        required: true,
      },
    },
    capacity: {
      type: Number,
      required: true,
    },
    rules: {
      type: String,
    },
    availability: {
      type: Boolean,
      default: true,
    },
    requests: [
      {
        seekerId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "User",
        },
        message: String,
        date: {
          type: Date,
          default: Date.now,
        },
      },
    ],
  },
  { timestamps: true }
);

const Shelter = mongoose.model("Shelter", shelterSchema);
export default Shelter;
