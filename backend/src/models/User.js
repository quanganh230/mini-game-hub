import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  username: { type: String, required: true, trim: true, minlength: 3, maxlength: 24, unique: true },
  email: { type: String, required: true, trim: true, lowercase: true, unique: true },
  password: { type: String, required: true, select: false },
  role: { type: String, enum: ["player", "admin"], default: "player" },
  xp: { type: Number, default: 0, min: 0 },
  totalScore: { type: Number, default: 0, min: 0 },
  gamesPlayed: { type: Number, default: 0, min: 0 }
}, { timestamps: true });

userSchema.index({ xp: -1, totalScore: -1 });
export default mongoose.model("User", userSchema);
