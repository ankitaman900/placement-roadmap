import { Interview } from '../models/Interview.js';

export async function bookInterview(req, res) {
  const payload = { ...req.body, student: req.user._id };
  const interview = await Interview.create(payload);
  res.status(201).json(interview);
}

export async function getMyInterviews(req, res) {
  const interviews = await Interview.find({ student: req.user._id }).populate('interviewer', 'name email');
  res.json(interviews);
}

export async function updateInterview(req, res) {
  const updated = await Interview.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(updated);
}
