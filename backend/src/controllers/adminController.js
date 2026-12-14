import User from "../models/User.js";
import GameResult from "../models/GameResult.js";

export async function stats(req, res, next) {
  try {
    const [users, results, totals] = await Promise.all([
      User.countDocuments(),
      GameResult.countDocuments(),
      GameResult.aggregate([{ $group: { _id: "$gameSlug", plays: { $sum: 1 }, score: { $sum: "$score" } } }])
    ]);
    res.json({ users, results, games: totals });
  } catch (err) { next(err); }
}

export async function listUsers(req, res, next) {
  try {
    const users = await User.find().select("-password").sort({ createdAt: -1 }).limit(100);
    res.json({ users });
  } catch (err) { next(err); }
}
