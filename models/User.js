import mongoose from "mongoose";

const UserSchema = new mongoose.Schema(
  {
    name: String,
    email: String,
    password: String,

    // Personality mode
    personality: {
      type: String,
      enum: ["caring", "playful", "romantic", "deep"],
      default: "caring"
    }
  },
  { timestamps: true }
);

export default mongoose.model("User", UserSchema);
