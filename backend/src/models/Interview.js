import mongoose from 'mongoose';

const interviewSchema = new mongoose.Schema(
  {
    student: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    interviewer: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    slot: { type: Date, required: true },
    type: { type: String, enum: ['HR', 'Technical'], required: true },
    meetingLink: String,
    rating: Number,
    feedback: String,
    aiFeedback: String,
    status: { type: String, enum: ['booked', 'completed', 'cancelled'], default: 'booked' }
  },
  { timestamps: true }
);

export const Interview = mongoose.model('Interview', interviewSchema);
