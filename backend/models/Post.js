import mongoose from "mongoose";

const commentSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  username: { type: String, required: true },
  text: { type: String, required: true, trim: true, maxlength: 500 }
}, { timestamps: true });

const postSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  username: { type: String, required: true },
  text: { type: String, trim: true, maxlength: 2000, default: "" },
  imageUrl: { type: String, trim: true, default: "" },
  likes: [{
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    username: String
  }],
  comments: [commentSchema]
}, { timestamps: true });

export default mongoose.model("Post", postSchema);
