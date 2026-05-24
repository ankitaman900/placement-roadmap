import { Discussion } from '../models/Discussion.js';

export async function listDiscussions(req, res) {
  const discussions = await Discussion.find().populate('user', 'name').sort({ createdAt: -1 }).limit(100);
  res.json(discussions);
}

export async function createDiscussion(req, res) {
  const discussion = await Discussion.create({ ...req.body, user: req.user._id });
  res.status(201).json(discussion);
}

export async function addReply(req, res) {
  const discussion = await Discussion.findById(req.params.id);
  if (!discussion) return res.status(404).json({ message: 'Discussion not found' });
  discussion.replies.push({ user: req.user._id, text: req.body.text });
  await discussion.save();
  res.json(discussion);
}
