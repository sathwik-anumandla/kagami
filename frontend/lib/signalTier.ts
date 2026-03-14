export function getSignalTier(score: number) {
  if (score >= 8.5) {
    return {
      label: "Major",
      color: "text-red-400",
    }
  }

  if (score >= 7) {
    return {
      label: "Strong",
      color: "text-yellow-400",
    }
  }

  return {
    label: "Notable",
    color: "text-muted-foreground",
  }
}