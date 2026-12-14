import "dotenv/config";
import app from "./app.js";
import { connectDB } from "./config/db.js";
import { seedGames } from "./services/gameService.js";

const PORT = process.env.PORT || 5000;

try {
  await connectDB();
  await seedGames();
  app.listen(PORT, () => console.log(`API running at http://localhost:${PORT}`));
} catch (error) {
  console.error("Startup failed:", error.message);
  process.exit(1);
}
