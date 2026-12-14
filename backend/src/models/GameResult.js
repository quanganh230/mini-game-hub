import mongoose from "mongoose";

const gameResultSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
  gameSlug: { type: String, required: true, index: true },
  score: { type: Number, required: true, min: 0 },
  xpEarned: { type: Number, required: true, min: 0 },
  details: { type: mongoose.Schema.Types.Mixed, default: {} }
}, { timestamps: true });

gameResultSchema.index({ user: 1, createdAt: -1 });
export default mongoose.model("GameResult", gameResultSchema);
