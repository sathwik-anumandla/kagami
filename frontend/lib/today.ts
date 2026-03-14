export function getTodayFormatted() {
  const today = new Date()

  return today.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  })
}