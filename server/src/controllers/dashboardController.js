import TestAttempt from '../models/TestAttempt.js';

export async function getDashboardSummary(req, res) {
  const attempts = await TestAttempt.find({ userId: 'demo-user' });
  const attemptCount = attempts.length;

  if (!attemptCount) {
    return res.json({ attempts: 0, highestBand: 0, avgBand: 0, timeSpentMinutes: 0, weakAreas: [] });
  }

  const bands = attempts.map((a) => a.bandScore);
  const highestBand = Math.max(...bands);
  const avgBand = bands.reduce((sum, v) => sum + v, 0) / bands.length;
  const weakMap = { reading: 0, writing: 0, listening: 0, speaking: 0 };

  attempts.forEach((a) => {
    weakMap.reading += a.sectionScores?.reading || 0;
    weakMap.writing += a.sectionScores?.writing || 0;
    weakMap.listening += a.sectionScores?.listening || 0;
    weakMap.speaking += a.sectionScores?.speaking || 0;
  });

  const weakAreas = Object.entries(weakMap)
    .sort((a, b) => a[1] - b[1])
    .slice(0, 2)
    .map(([k]) => k[0].toUpperCase() + k.slice(1));

  res.json({
    attempts: attemptCount,
    highestBand,
    avgBand,
    timeSpentMinutes: attemptCount * 45,
    weakAreas
  });
}
