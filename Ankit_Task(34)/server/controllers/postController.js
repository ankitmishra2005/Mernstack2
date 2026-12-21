const mongoose = require("mongoose");
const Post = require("../models/Post");
const User = require("../models/User");

exports.createPost = async (req, res, next) => {
  try {
    const { title, content, userId } = req.body;

    if (typeof title !== "string" || !title.trim() ||
        typeof content !== "string" || !content.trim() ||
        typeof userId !== "string" || !mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(400).json({
        success: false,
        message: "Valid title, content, and userId are required."
      });
    }

    const userExists = await User.exists({ _id: userId });
    if (!userExists) {
      return res.status(404).json({
        success: false,
        message: "The selected user does not exist."
      });
    }

    const post = await Post.create({
      title: title.trim(),
      content: content.trim(),
      user: userId
    });

    const populatedPost = await Post.findById(post._id).populate("user", "name email");
    return res.status(201).json({
      success: true,
      message: "Post created successfully.",
      data: populatedPost
    });
  } catch (error) {
    next(error);
  }
};

exports.getPosts = async (req, res, next) => {
  try {
    const posts = await Post.find()
      .populate("user", "name email")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: posts.length,
      data: posts
    });
  } catch (error) {
    next(error);
  }
};
