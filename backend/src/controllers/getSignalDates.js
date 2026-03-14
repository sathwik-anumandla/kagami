import prisma from "../db/prisma.js";

export async function getSignalDates(req, res) {
  try {

    const dates = await prisma.$queryRaw`
      SELECT DISTINCT DATE(created_at) as date
      FROM "Signal"
      ORDER BY date DESC
      LIMIT 7
    `;

    const result = dates.map(d => d.date);

    res.json(result);

  } catch (err) {
    console.error("[GET_SIGNAL_DATES_ERROR]", err);
    res.status(500).json({ error: "Failed to fetch dates" });
  }
}