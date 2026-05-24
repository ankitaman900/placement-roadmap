import mongoose from 'mongoose';

const replySchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  text: String,
  upvotes: { type: Number, default: 0 }
});

const discussionSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    title: String,
    content: String,
    tags: [String],
    upvotes: { type: Number, default: 0 },
    replies: [replySchema]
  },
  { timestamps: true }
);

export const Discussion = mongoose.model('Discussion', discussionSchema);
