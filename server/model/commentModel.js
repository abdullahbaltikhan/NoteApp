const mongoose = require("mongoose");

const commentSchema = new mongoose.Schema(
  {
    noteId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "noteModel",
      required: true,
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "userModel",
      required: true,
    },
    comment: { type: String, required: true },

    // Optional: comment replies
    parentCommentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "commentModel", // self-reference for replies
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

const commentModel = mongoose.model("commentModel", commentSchema);

module.exports = commentModel;
