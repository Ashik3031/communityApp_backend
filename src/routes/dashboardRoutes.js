import express from "express";
import auth from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/stats", auth, async (req, res) => {
  res.json({
    tasksToday: 5,
    eventsUpcoming: 3,
    notices: 2,
  });
});

export default router;
