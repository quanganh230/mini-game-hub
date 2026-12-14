import { Router } from "express";
import { listGames, myHistory, spinWheel, submitScore } from "../controllers/gameController.js";
import { protect } from "../middleware/auth.js";

const router = Router();
router.get("/", listGames);
router.post("/:slug/score", protect, submitScore);
router.post("/lucky-wheel/spin", protect, spinWheel);
router.get("/history/me", protect, myHistory);
export default router;
