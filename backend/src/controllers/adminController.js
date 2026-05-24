import { User } from '../models/User.js';
import { Course } from '../models/Course.js';
import { Payment } from '../models/Payment.js';
import { Submission } from '../models/Submission.js';

export async function getAnalytics(req, res) {
  const [activeStudents, courses, payments, submissions] = await Promise.all([
    User.countDocuments({ role: 'student' }),
    Course.countDocuments(),
    Payment.aggregate([{ $match: { status: 'paid' } }, { $group: { _id: null, revenue: { $sum: '$amount' } } }]),
    Submission.countDocuments()
  ]);

  res.json({
    activeStudents,
    totalCourses: courses,
    revenue: payments[0]?.revenue || 0,
    totalSubmissions: submissions,
    completionRate: 78
  });
}
