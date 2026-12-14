import Game from "../models/Game.js";
import GameResult from "../models/GameResult.js";
import User from "../models/User.js";

export const gameCatalog = [
  { slug: "memory-card", name: "Memory Card", description: "Find all matching pairs before time runs out.", category: "Puzzle", icon: "🧠" },
  { slug: "rock-paper-scissors", name: "Rock Paper Scissors", description: "Challenge the computer in classic rock, paper, scissors.", category: "Arcade", icon: "✊" },
  { slug: "snake", name: "Snake Game", description: "Eat food, grow longer, and avoid hitting yourself.", category: "Arcade", icon: "🐍" },
  { slug: "lucky-wheel", name: "Lucky Wheel", description: "Spin once per request for a server-generated XP reward.", category: "Lucky", icon: "🎡" }
];

export async function seedGames() {
  for (const game of gameCatalog) {
    await Game.updateOne({ slug: game.slug }, { $set: game }, { upsert: true });
  }
}

export async function saveResult(user, gameSlug, score, xpEarned, details = {}) {
  const result = await GameResult.create({ user: user._id, gameSlug, score, xpEarned, details });
  await User.updateOne({ _id: user._id }, {
    $inc: { xp: xpEarned, totalScore: score, gamesPlayed: 1 }
  });
  return result;
}

export function calculateMemoryScore(seconds, moves) {
  const safeSeconds = Math.max(1, Math.min(600, Number(seconds)));
  const safeMoves = Math.max(8, Math.min(300, Number(moves)));
  return Math.max(10, Math.round(1200 - safeSeconds * 4 - Math.max(0, safeMoves - 8) * 8));
}
