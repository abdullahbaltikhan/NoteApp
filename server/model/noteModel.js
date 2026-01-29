const mongoose = require("mongoose");

const noteModelSchema = new mongoose.Schema(
  {
    title: { type: String, require: true },
    description: { type: String, require: true },
    image: { type: String },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "userModel",
      require: true,
    }
  },
  {
    timestamps: true,
  }
);

const NoteModel = mongoose.model("noteModel", noteModelSchema);

module.exports = NoteModel;
