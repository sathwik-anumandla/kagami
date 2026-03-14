"use client";

import { useEffect, useState } from "react";

import SignalCard from "@/components/SignalCard";
import DateSelector from "@/components/DateSelector";

const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000";

export default function ArchivePage() {
  const [dates, setDates] = useState<string[]>([]);
  const [signals, setSignals] = useState<any[]>([]);
  const [selectedDate, setSelectedDate] = useState<string>("");

  async function loadSignals(date: string) {
    try {
      const res = await fetch(`${API}/signals/archive?date=${date}`);

      if (!res.ok) {
        throw new Error("Failed to fetch signals");
      }

      const data = await res.json();

      setSignals(data);
      setSelectedDate(date);
    } catch (err) {
      console.error("Archive fetch error:", err);
      setSignals([]);
    }
  }

  useEffect(() => {
    async function loadDates() {
      try {
        const res = await fetch(`${API}/signals/dates`);

        if (!res.ok) {
          throw new Error("Failed to fetch dates");
        }

        const data = await res.json();

        setDates(data);

        if (data.length > 0) {
          await loadSignals(data[0]);
        }
      } catch (err) {
        console.error("Date fetch error:", err);
      }
    }

    loadDates();
  }, []);

  return (
    <main className="space-y-12">
      <header className="space-y-4">
        <h1 className="text-2xl font-semibold">Archive</h1>

        <DateSelector
          dates={dates}
          value={selectedDate}
          onChange={loadSignals}
        />
      </header>

      <section className="space-y-8">
        {signals.length === 0 && (
          <p className="text-sm text-muted-foreground">
            No signals for this day.
          </p>
        )}
        {signals.map((signal) => (
          <SignalCard key={signal.url} signal={signal} />
        ))}
      </section>
    </main>
  );
}
