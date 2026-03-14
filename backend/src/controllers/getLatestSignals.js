import prisma from "../db/prisma.js";

export async function getLatestSignals(req, res) {
  try {

    const since = new Date(Date.now() - 24 * 60 * 60 * 1000);

    const signals = await prisma.signal.findMany({
      where: {
        created_at: {
          gte: since
        }
      },
      orderBy: {
        score: "desc"
      },
      take: 20,
      select: {
        title: true,
        summary: true,
        description: true,
        why_it_matters: true,
        tags: true,
        score: true,
        source: true,
        url: true,
        published_at: true
      }
    });

    res.json(signals);

  } catch (err) {
    console.error("[GET_LATEST_SIGNALS_ERROR]", err);
    res.status(500).json({ error: "Failed to fetch signals" });
  }
}