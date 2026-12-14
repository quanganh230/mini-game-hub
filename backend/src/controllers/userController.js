import User from "../models/User.js";
import GameResult from "../models/GameResult.js";

export async function profile(req, res, next) {
  try {
    const user = await User.findById(req.user._id).select("-password");
    const recentResults = await GameResult.find({ user: req.user._id }).sort({ createdAt: -1 }).limit(10);
    res.json({ user, recentResults });
  } catch (err) { next(err); }
}

export async function leaderboard(req, res, next) {
  try {
    const users = await User.find({}).sort({ xp: -1, totalScore: -1 }).limit(20)
      .select("username xp totalScore gamesPlayed");
    res.json({ leaderboard: users });
  } catch (err) { next(err); }
}
