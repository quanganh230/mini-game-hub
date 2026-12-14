import { Router } from "express";
import { leaderboard, profile } from "../controllers/userController.js";
import { protect } from "../middleware/auth.js";

const router = Router();
router.get("/leaderboard", leaderboard);
router.get("/users/me", protect, profile);
export default router;
