import mongoose from 'mongoose';

const submissionSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    problem: { type: mongoose.Schema.Types.ObjectId, ref: 'CodingProblem', required: true },
    language: { type: String, enum: ['java', 'python', 'cpp', 'javascript'], required: true },
    code: { type: String, required: true },
    status: { type: String, enum: ['Accepted', 'Wrong Answer', 'TLE', 'Runtime Error'], default: 'Wrong Answer' },
    runtime: String,
    memory: String,
    score: { type: Number, default: 0 }
  },
  { timestamps: true }
);

export const Submission = mongoose.model('Submission', submissionSchema);
