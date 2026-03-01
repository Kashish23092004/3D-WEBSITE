import mongoose from 'mongoose';

const sectionScoresSchema = new mongoose.Schema(
  {
    reading: { type: Number, default: 0 },
    writing: { type: Number, default: 0 },
    listening: { type: Number, default: 0 },
    speaking: { type: Number, default: 0 }
  },
  { _id: false }
);

const testAttemptSchema = new mongoose.Schema(
  {
    userId: { type: String, default: 'demo-user' },
    testType: { type: String, enum: ['full', 'section'], required: true },
    section: {
      type: String,
      enum: ['reading', 'writing', 'listening', 'speaking', 'full'],
      required: true
    },
    testName: { type: String, required: true },
    bandScore: { type: Number, required: true },
    sectionScores: { type: sectionScoresSchema, default: () => ({}) },
    feedback: { type: String, default: '' },
    attemptedAt: { type: Date, default: Date.now }
  },
  { timestamps: true }
);

export default mongoose.model('TestAttempt', testAttemptSchema);
