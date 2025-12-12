// backend/routes/communityRoutes.js
import express from "express";
import auth from "../middleware/authMiddleware.js"; // your JWT auth middleware
import {
  createPost,
  listPosts,
  toggleLike,
  addComment,
  getPost,
} from "../controllers/communityController.js";

const router = express.Router();

// All routes protected; if you want some public, remove auth
router.post("/posts", auth, createPost);
router.get("/posts", auth, listPosts);
router.get("/posts/:id", auth, getPost);
router.post("/posts/:id/like", auth, toggleLike);
router.post("/posts/:id/comment", auth, addComment);

export default router;
