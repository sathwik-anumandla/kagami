export function calculateSignalScore(signal) {

  const aiScore = signal.score || 5
  const credibility = signal.credibility || 5
  const priority = signal.priority || 5

  const finalScore =
    (aiScore * 0.7) +
    (credibility * 0.2) +
    (priority * 0.1)

  return Number(finalScore.toFixed(2))
}