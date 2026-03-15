const API_URL = process.env.NEXT_PUBLIC_API_URL;

export async function fetchLatestSignals() {
  try {
    const res = await fetch(`${API_URL}/signals/latest`, {
      cache: "no-store",
    });

    if (!res.ok) {
      console.error("API error:", res.status);
      return [];
    }

    return res.json();
  } catch (err) {
    console.error("Fetch error:", err);
    return [];
  }
}

export async function fetchArchiveSignals(date: string) {
  const res = await fetch(`${API_URL}/signals/archive?date=${date}`, {
    cache: "no-store",
  });

  if (!res.ok) throw new Error("Failed to fetch archive");

  return res.json();
}

export async function fetchSignalDates() {
  const res = await fetch(`${API_URL}/signals/dates`, {
    cache: "no-store",
  });

  if (!res.ok) throw new Error("Failed to fetch dates");

  return res.json();
}
