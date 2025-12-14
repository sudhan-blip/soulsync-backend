import mongoose from "mongoose";

const MemorySchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    key: String,
    value: String,
    importance: Number
  },
  { timestamps: true }
);

export default mongoose.model("Memory", MemorySchema);
