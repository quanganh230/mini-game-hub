import bcrypt from "bcryptjs";
import User from "../models/User.js";
import { createToken } from "../utils/token.js";

function publicUser(user) {
  return {
    id: user._id,
    username: user.username,
    email: user.email,
    role: user.role,
    xp: user.xp,
    totalScore: user.totalScore,
    gamesPlayed: user.gamesPlayed
  };
}

export async function register(req, res, next) {
  try {
    const { username, email, password } = req.body;
    if (!username || !email || !password) return res.status(400).json({ message: "Username, email and password are required." });
    if (String(username).trim().length < 3) return res.status(400).json({ message: "Username must contain at least 3 characters." });
    if (String(password).length < 8) return res.status(400).json({ message: "Password must contain at least 8 characters." });

    const hash = await bcrypt.hash(password, 12);
    const user = await User.create({ username, email, password: hash });
    res.status(201).json({ token: createToken(user._id), user: publicUser(user) });
  } catch (err) { next(err); }
}

export async function login(req, res, next) {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email: String(email || "").toLowerCase() }).select("+password");
    if (!user || !(await bcrypt.compare(password || "", user.password))) {
      return res.status(401).json({ message: "Email or password is incorrect." });
    }
    res.json({ token: createToken(user._id), user: publicUser(user) });
  } catch (err) { next(err); }
}

export async function me(req, res) {
  res.json({ user: publicUser(req.user) });
}
