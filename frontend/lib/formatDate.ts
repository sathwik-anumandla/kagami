export function formatDate(date: string) {
  const d = new Date(date)

  return d.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  })
}