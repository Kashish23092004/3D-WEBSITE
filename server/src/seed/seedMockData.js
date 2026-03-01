import 'dotenv/config';
import { connectDB } from '../config/db.js';
import TestAttempt from '../models/TestAttempt.js';

const seed = async () => {
  await connectDB(process.env.MONGODB_URI);

  await TestAttempt.deleteMany({ userId: 'demo-user' });

  await TestAttempt.insertMany([
    {
      testType: 'full',
      section: 'full',
      testName: 'Full Mock 1',
      bandScore: 6.5,
      feedback: 'Focus on writing coherence.',
      sectionScores: { reading: 6.5, writing: 6.0, listening: 7.0, speaking: 6.5 }
    },
    {
      testType: 'full',
      section: 'full',
      testName: 'Full Mock 1',
      bandScore: 7.0,
      feedback: 'Improved speaking confidence.',
      sectionScores: { reading: 7.0, writing: 6.5, listening: 7.5, speaking: 7.0 }
    },
    {
      testType: 'section',
      section: 'reading',
      testName: 'Reading Test 3',
      bandScore: 6.0,
      feedback: 'Practice matching headings.',
      sectionScores: { reading: 6.0, writing: 0, listening: 0, speaking: 0 }
    }
  ]);

  console.log('Mock data seeded');
  process.exit(0);
};

seed().catch((error) => {
  console.error(error);
  process.exit(1);
});
