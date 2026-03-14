import prisma from "../db/prisma.js";

export async function getArchiveSignals(req, res) {
  try {

    const { date } = req.query;

    if (!date) {
      return res.status(400).json({ error: "Date required" });
    }

    const start = new Date(date);
    const end = new Date(date);

    end.setHours(23, 59, 59, 999);

    const signals = await prisma.signal.findMany({
      where: {
        created_at: {
          gte: start,
          lte: end
        }
      },
      orderBy: {
        score: "desc"
      },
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
    console.error("[GET_ARCHIVE_SIGNALS_ERROR]", err);
    res.status(500).json({ error: "Failed to fetch archive signals" });
  }
}