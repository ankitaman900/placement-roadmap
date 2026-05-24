import 'dotenv/config';
import { connectDB } from '../config/db.js';
import { User } from '../models/User.js';
import { Course } from '../models/Course.js';
import { CodingProblem } from '../models/CodingProblem.js';

await connectDB();
await Promise.all([User.deleteMany({}), Course.deleteMany({}), CodingProblem.deleteMany({})]);

const admin = await User.create({ name: 'Admin User', email: 'admin@example.com', password: 'Admin@123', role: 'admin' });
const instructor = await User.create({ name: 'Instructor One', email: 'inst@example.com', password: 'Inst@123', role: 'instructor' });
await User.create({ name: 'Student One', email: 'student@example.com', password: 'Student@123', role: 'student' });

await Course.create({
  title: 'Complete DSA in Java',
  description: 'Interview-centric DSA from basics to advanced patterns',
  category: 'DSA',
  level: 'Intermediate',
  price: 4999,
  instructor: instructor._id,
  lessons: [{ title: 'Arrays & Strings', videoUrl: 'https://example.com/video1', notesPdfUrl: 'https://example.com/notes1.pdf' }]
});

await CodingProblem.create({
  title: 'Two Sum',
  statement: 'Given an array nums and target, return indices of two numbers adding to target.',
  difficulty: 'Easy',
  tags: ['Array', 'HashMap'],
  companies: ['Amazon', 'Google'],
  hints: ['Use a hashmap for O(n)'],
  constraints: ['2 <= nums.length <= 1e5'],
  testCases: [{ input: '[2,7,11,15],9', output: '[0,1]' }],
  starterCode: { python: 'def twoSum(nums, target):\n    pass' }
});

console.log('Seed completed. Admin:', admin.email);
process.exit(0);
