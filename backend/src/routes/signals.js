import express from "express";

import { getLatestSignals } from "../controllers/getLatestSignals.js";
import { getArchiveSignals } from "../controllers/getArchiveSignals.js";
import { getSignalDates } from "../controllers/getSignalDates.js";
import { updateNewsPipeline } from "../pipeline/updateNews.js";

const router = express.Router();

router.get("/latest", getLatestSignals);

router.get("/archive", getArchiveSignals);

router.get("/dates", getSignalDates);

router.post("/update", async (req, res) => {
  const auth = req.headers.authorization;

  if (auth !== `Bearer ${process.env.CRON_SECRET}`) {
    return res.status(401).json({ error: "Unauthorized" });
  }

  await updateNewsPipeline();

  res.json({ message: "Pipeline executed" });
});

export default router;