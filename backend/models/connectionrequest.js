
import mongoose from "mongoose";

const { Schema, model, models } = mongoose;

const connectionRequestSchema = new Schema(
  {
    seeker: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    shelter: {
      type: Schema.Types.ObjectId,
      ref: "Shelter",
      required: true,
    },
    message: {
      type: String,
      default: "",
    },
    status: {
      type: String,
      enum: ["pending", "accepted", "rejected"],
      default: "pending",
    },
    respondedAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

// ✅ Prevent model overwrite on re-import
const ConnectionRequest =
  models.ConnectionRequest || model("ConnectionRequest", connectionRequestSchema);

export default ConnectionRequest;
