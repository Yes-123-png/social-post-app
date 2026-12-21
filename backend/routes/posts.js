import express from "express";
import mongoose from "mongoose";
import Post from "../models/Post.js";
import auth from "../middleware/auth.js";

const router = express.Router();

// Public feed with simple pagination.
router.get("/", async (req, res) => {
  try {
    const page = Math.max(1, Number.parseInt(req.query.page, 10) || 1);
    const limit = Math.min(20, Math.max(1, Number.parseInt(req.query.limit, 10) || 10));
    const [posts, total] = await Promise.all([
      Post.find().sort({ createdAt: -1 }).skip((page - 1) * limit).limit(limit).lean(),
      Post.countDocuments()
    ]);
    res.json({ posts, page, pages: Math.ceil(total / limit), total });
  } catch {
    res.status(500).json({ message: "Could not load posts." });
  }
});

router.post("/", auth, async (req, res) => {
  try {
    const text = (req.body.text || "").trim();
    const imageUrl = (req.body.imageUrl || "").trim();
    if (!text && !imageUrl)
      return res.status(400).json({ message: "Add text or an image URL to publish a post." });
    if (text.length > 2000)
      return res.status(400).json({ message: "Post text must be 2000 characters or fewer." });
    if (imageUrl && !/^https?:\/\/.+/i.test(imageUrl))
      return res.status(400).json({ message: "Image must be a valid http or https URL." });

    const post = await Post.create({
      userId: req.user.id, username: req.user.username, text, imageUrl
    });
    res.status(201).json(post);
  } catch {
    res.status(500).json({ message: "Could not create post." });
  }
});

router.post("/:id/like", auth, async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: "Invalid post ID." });
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: "Post not found." });
    const index = post.likes.findIndex(like => like.userId.toString() === req.user.id);
    if (index >= 0) post.likes.splice(index, 1);
    else post.likes.push({ userId: req.user.id, username: req.user.username });
    await post.save();
    res.json({ likes: post.likes, liked: index < 0 });
  } catch {
    res.status(500).json({ message: "Could not update like." });
  }
});

router.post("/:id/comments", auth, async (req, res) => {
  try {
    const text = (req.body.text || "").trim();
    if (!text) return res.status(400).json({ message: "Comment cannot be empty." });
    if (text.length > 500) return res.status(400).json({ message: "Comment must be 500 characters or fewer." });
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: "Post not found." });
    post.comments.push({ userId: req.user.id, username: req.user.username, text });
    await post.save();
    res.status(201).json(post.comments[post.comments.length - 1]);
  } catch {
    res.status(500).json({ message: "Could not add comment." });
  }
});

export default router;
