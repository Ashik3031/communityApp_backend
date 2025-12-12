import express from "express";
import auth from "../middleware/authMiddleware.js";
import { getConversations, getMessages } from "../controllers/chatController.js";

const router = express.Router();

router.get("/conversations", auth, getConversations);
router.get("/conversations/:conversationId/messages", auth, getMessages);

export default router;
