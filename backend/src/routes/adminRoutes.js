import { Router } from "express";
import { listUsers, stats } from "../controllers/adminController.js";
import { adminOnly, protect } from "../middleware/auth.js";

const router = Router();
router.use(protect, adminOnly);
router.get("/stats", stats);
router.get("/users", listUsers);
export default router;
