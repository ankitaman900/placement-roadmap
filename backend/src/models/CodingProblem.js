import mongoose from 'mongoose';

const codingProblemSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    statement: { type: String, required: true },
    difficulty: { type: String, enum: ['Easy', 'Medium', 'Hard'], required: true },
    tags: [String],
    companies: [String],
    hints: [String],
    constraints: [String],
    testCases: [{ input: String, output: String, isHidden: { type: Boolean, default: false }],
    starterCode: {
      java: String,
      python: String,
      cpp: String,
      javascript: String
    }
  },
  { timestamps: true }
);

export const CodingProblem = mongoose.model('CodingProblem', codingProblemSchema);
