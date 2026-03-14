import prisma from "../../db/prisma.js";

export async function getSignals() {
  const signals = await prisma.signal.findMany({
  orderBy: {
    score: "desc"
  },
  take: 20
})

  return signals;
}
