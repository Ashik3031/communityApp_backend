import express from "express";
import Post from "../models/Post.js";
import auth from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", auth, async (req, res) => {
  const posts = await Post.find()
    .sort({ createdAt: -1 })
    .limit(50)
    .populate("author", "name email");

  res.json({ posts });
});

router.post("/", auth, async (req, res) => {
  const { title, body } = req.body;

  const post = await Post.create({
    title,
    body,
    author: req.user._id,
  });

  res.json({ post });
});

export default router;
