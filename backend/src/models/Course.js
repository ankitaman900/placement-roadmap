import mongoose from 'mongoose';

const lessonSchema = new mongoose.Schema({
  title: String,
  videoUrl: String,
  notesPdfUrl: String,
  durationInMin: Number,
  assignment: String,
  quiz: [{ question: String, options: [String], answer: String }]
});

const courseSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: String,
    category: { type: String, enum: ['DSA', 'DBMS', 'SQL', 'Aptitude', 'Interview', 'Resume', 'OS'] },
    level: { type: String, enum: ['Beginner', 'Intermediate', 'Advanced'] },
    price: { type: Number, default: 0 },
    instructor: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    lessons: [lessonSchema],
    enrolledStudents: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }]
  },
  { timestamps: true }
);

export const Course = mongoose.model('Course', courseSchema);
