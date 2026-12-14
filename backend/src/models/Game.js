import mongoose from "mongoose";

const gameSchema = new mongoose.Schema({
  slug: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  description: String,
  category: String,
  icon: String,
  active: { type: Boolean, default: true }
}, { timestamps: true });

export default mongoose.model("Game", gameSchema);
