import Game from "../models/Game.js";
import GameResult from "../models/GameResult.js";
import User from "../models/User.js";
import { calculateMemoryScore, saveResult } from "../services/gameService.js";

export async function listGames(req, res, next) {
  try {
    const games = await Game.find({ active: true }).sort({ createdAt: 1 }).lean();
    res.json({ games });
  } catch (err) { next(err); }
}

export async function submitScore(req, res, next) {
  try {
    const { slug } = req.params;
    const { seconds, moves, playerChoice, computerChoice, outcome, score: clientScore } = req.body;
    let score = 0;
    let details = {};

    if (slug === "memory-card") {
      if (!Number.isFinite(Number(seconds)) || !Number.isFinite(Number(moves))) return res.status(400).json({ message: "Valid seconds and moves are required." });
      score = calculateMemoryScore(seconds, moves);
      details = { seconds: Number(seconds), moves: Number(moves) };
    } else if (slug === "rock-paper-scissors") {
      const valid = ["rock", "paper", "scissors"];
      if (!valid.includes(playerChoice) || !valid.includes(computerChoice)) return res.status(400).json({ message: "Invalid choice." });
      const actual = playerChoice === computerChoice ? "draw" :
        ((playerChoice === "rock" && computerChoice === "scissors") ||
         (playerChoice === "paper" && computerChoice === "rock") ||
         (playerChoice === "scissors" && computerChoice === "paper")) ? "win" : "loss";
      if (outcome !== actual) return res.status(400).json({ message: "Round result does not match the submitted choices." });
      score = actual === "win" ? 100 : actual === "draw" ? 20 : 0;
      details = { playerChoice, computerChoice, outcome: actual };
    } else if (slug === "snake") {
      const raw = Number(clientScore);
      if (!Number.isFinite(raw) || raw < 0) return res.status(400).json({ message: "Invalid score." });
      score = Math.min(5000, Math.floor(raw / 10) * 10);
      details = { score };
    } else {
      return res.status(400).json({ message: "This game uses a dedicated endpoint." });
    }

    const xpEarned = Math.floor(score / 10);
    const result = await saveResult(req.user, slug, score, xpEarned, details);
    const updatedUser = await User.findById(req.user._id);
    res.status(201).json({ message: "Result saved.", result, user: updatedUser });
  } catch (err) { next(err); }
}

export async function spinWheel(req, res, next) {
  try {
    const rewards = [
      { xp: 0, weight: 15 }, { xp: 5, weight: 25 }, { xp: 10, weight: 25 },
      { xp: 20, weight: 20 }, { xp: 50, weight: 12 }, { xp: 100, weight: 3 }
    ];
    const total = rewards.reduce((sum, item) => sum + item.weight, 0);
    let roll = Math.random() * total;
    let reward = rewards[0].xp;
    for (const item of rewards) {
      roll -= item.weight;
      if (roll <= 0) { reward = item.xp; break; }
    }
    const result = await saveResult(req.user, "lucky-wheel", reward, reward, { reward });
    const user = await User.findById(req.user._id);
    res.status(201).json({ reward, result, user });
  } catch (err) { next(err); }
}

export async function myHistory(req, res, next) {
  try {
    const results = await GameResult.find({ user: req.user._id }).sort({ createdAt: -1 }).limit(30);
    res.json({ results });
  } catch (err) { next(err); }
}
