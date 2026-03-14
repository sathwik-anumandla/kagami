import prisma from "../../db/prisma.js";
import { calculateSignalScore } from "../../utils/calculateSignalScore.js";

export async function saveSignals(signals) {

  for (const signal of signals) {

    try {
      const finalScore = calculateSignalScore(signal);
      await prisma.signal.create({
        data: {
          title: signal.title,
          summary: signal.summary,
          description: signal.description,
          why_it_matters: signal.why_it_matters || "",
          url: signal.url,
          source: signal.source,
          sources: signal.sources || [signal.source],
          tags: signal.tags || [],
          score: finalScore,
          category: signal.category || "tech_news",
          published_at: signal.published_at ? new Date(signal.published_at) : null
        }
      });

    } catch (err) {

      if (err.code === "P2002") {
        console.log(`[DUPLICATE] ${signal.url}`);
      } else {
        console.error("[DB_ERROR]", err.message);
      }

    }

  }

}