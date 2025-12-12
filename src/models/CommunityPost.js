import mongoose from "mongoose";

const CommentSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    text: { type: String, required: true }
  },
  { timestamps: true }
);

const CommunityPostSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    title: { type: String, required: true },
    content: { type: String, required: true },
    image: { type: String },

    // ⭐ Likes
    likes: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],

    // ⭐ Comments
    comments: [CommentSchema],
  },
  { timestamps: true }
);

export default mongoose.model("CommunityPost", CommunityPostSchema);
