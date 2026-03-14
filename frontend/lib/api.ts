const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000"

export async function fetchLatestSignals() {
  const res = await fetch(`${API_URL}/signals/latest`, {
    cache: "no-store",
  })

  if (!res.ok) throw new Error("Failed to fetch signals")

  return res.json()
}

export async function fetchArchiveSignals(date: string) {
  const res = await fetch(`${API_URL}/signals/archive?date=${date}`, {
    cache: "no-store",
  })

  if (!res.ok) throw new Error("Failed to fetch archive")

  return res.json()
}

export async function fetchSignalDates() {
  const res = await fetch(`${API_URL}/signals/dates`, {
    cache: "no-store",
  })

  if (!res.ok) throw new Error("Failed to fetch dates")

  return res.json()
}