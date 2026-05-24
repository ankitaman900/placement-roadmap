import { Notification } from '../models/Notification.js';

export async function listMyNotifications(req, res) {
  const data = await Notification.find({ user: req.user._id }).sort({ createdAt: -1 });
  res.json(data);
}

export async function createAnnouncement(req, res) {
  const { userIds, title, message } = req.body;
  const docs = userIds.map((id) => ({ user: id, title, message, type: 'announcement' }));
  await Notification.insertMany(docs);
  res.status(201).json({ message: 'Announcement sent' });
}
