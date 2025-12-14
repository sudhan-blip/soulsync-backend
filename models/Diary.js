import mongoose from "mongoose";

const diarySchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },
  date: {
    type: String, // YYYY-MM-DD
    required: true
  },
  summary: {
    type: String,
    required: true
  }
}, { timestamps: true });

export default mongoose.model("Diary", diarySchema);
