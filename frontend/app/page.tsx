import SignalCard from "@/components/SignalCard";
import { fetchLatestSignals } from "@/lib/api";
import { Separator } from "@/components/ui/separator";
import { getTodayFormatted } from "@/lib/today";

export default async function HomePage() {
  const signals = await fetchLatestSignals();
  const today = getTodayFormatted();
  return (
    <main className="space-y-10">
      {/* <Separator className="mb-12" /> */}
      <header className="space-y-2 flex items-center gap-2 justify-center select-none">
        <h1 className="text-2xl font-semibold font-serif">Today</h1>

        <p className="text-sm text-muted-foreground">{today}</p>
      </header>

      {/* <Separator className="mb-12" /> */}

      <section>
        {signals.map((signal: any) => (
          <SignalCard key={signal.url} signal={signal} />
        ))}
      </section>
    </main>
  );
}
