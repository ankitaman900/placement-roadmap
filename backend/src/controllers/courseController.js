import { Course } from '../models/Course.js';

export async function getCourses(req, res) {
  const { q, category } = req.query;
  const filter = {};
  if (category) filter.category = category;
  if (q) filter.title = { $regex: q, $options: 'i' };
  const courses = await Course.find(filter).populate('instructor', 'name email').limit(50);
  res.json(courses);
}

export async function createCourse(req, res) {
  const course = await Course.create({ ...req.body, instructor: req.user._id });
  res.status(201).json(course);
}

export async function enrollCourse(req, res) {
  const course = await Course.findById(req.params.id);
  if (!course) return res.status(404).json({ message: 'Course not found' });
  if (!course.enrolledStudents.includes(req.user._id)) course.enrolledStudents.push(req.user._id);
  await course.save();
  res.json({ message: 'Enrolled successfully' });
}
