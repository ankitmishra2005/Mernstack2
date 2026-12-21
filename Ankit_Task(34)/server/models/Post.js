const mongoose = require("mongoose");

const postSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Post title is required."],
      trim: true,
      minlength: [2, "Title must contain at least 2 characters."],
      maxlength: [160, "Title cannot exceed 160 characters."]
    },
    content: {
      type: String,
      required: [true, "Post content is required."],
      trim: true,
      minlength: [1, "Post content cannot be empty."]
    },
    // Reference to the User document that authored this post.
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: [true, "A user reference is required."]
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Post", postSchema);
