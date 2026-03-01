import TestAttempt from '../models/TestAttempt.js';

export async function getAttempts(req, res) {
  const attempts = await TestAttempt.find({ userId: 'demo-user' }).sort({ attemptedAt: -1 });

  const withComparison = attempts.map((attempt, index) => {
    const previous = attempts.slice(index + 1).find((a) => a.testName === attempt.testName);
    const previousBand = previous?.bandScore ?? null;
    const improvement = previousBand == null ? null : attempt.bandScore - previousBand;

    return {
      ...attempt.toObject(),
      previousBand,
      improvement
    };
  });

  res.json(withComparison);
}

export async function createAttempt(req, res) {
  const payload = { ...req.body, userId: 'demo-user' };
  const created = await TestAttempt.create(payload);
  res.status(201).json(created);
}
