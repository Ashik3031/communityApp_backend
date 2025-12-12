import CommunityPost from "../models/CommunityPost.js";

// CREATE POST
export const createPost = async (req, res) => {
  try {
    const { title, content, image } = req.body;

    const post = await CommunityPost.create({
      user: req.user.id,
      title,
      content,
      image,
    });

    res.json({ success: true, post });
  } catch (err) {
    res.status(500).json({ message: "Error creating post" });
  }
};

// GET ALL POSTS
export const listPosts = async (req, res) => {
  try {
    const posts = await CommunityPost.find()
      .populate("user", "name email")
      .populate("comments.user", "name email")
      .sort({ createdAt: -1 });

    res.json({ success: true, posts });
  } catch (err) {
    res.status(500).json({ message: "Error fetching posts" });
  }
};

// GET ONE POST
export const getPost = async (req, res) => {
  try {
    const post = await CommunityPost.findById(req.params.id)
      .populate("user", "name email")
      .populate("comments.user", "name email");

    if (!post) return res.status(404).json({ message: "Post not found" });

    res.json({ success: true, post });
  } catch (err) {
    res.status(500).json({ message: "Error fetching post" });
  }
};

// LIKE / UNLIKE POST
export const toggleLike = async (req, res) => {
  try {
    const post = await CommunityPost.findById(req.params.id);
    if (!post) return res.status(404).json({ message: "Post not found" });

    const userId = req.user.id;

    if (post.likes.includes(userId)) {
      post.likes.pull(userId);
    } else {
      post.likes.push(userId);
    }

    await post.save();
    res.json({ success: true, likes: post.likes.length });
  } catch (err) {
    res.status(500).json({ message: "Error updating like" });
  }
};

// ADD COMMENT
export const addComment = async (req, res) => {
  try {
    const { text } = req.body;

    const post = await CommunityPost.findById(req.params.id);
    if (!post) return res.status(404).json({ message: "Post not found" });

    post.comments.push({
      user: req.user.id,
      text,
    });

    await post.save();

    res.json({ success: true, comments: post.comments });
  } catch (err) {
    res.status(500).json({ message: "Error adding comment" });
  }
};

// DELETE POST
export const deletePost = async (req, res) => {
  try {
    const post = await CommunityPost.findById(req.params.id);

    if (!post) return res.status(404).json({ message: "Post not found" });

    if (post.user.toString() !== req.user.id)
      return res.status(403).json({ message: "Unauthorized" });

    await post.deleteOne();
    res.json({ success: true, message: "Post deleted" });
  } catch (err) {
    res.status(500).json({ message: "Error deleting post" });
  }
};
