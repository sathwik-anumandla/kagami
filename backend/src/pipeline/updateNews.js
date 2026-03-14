import { fetchNews } from "../services/ingestion/fetchNews.js";
import { fetchNewsAPI } from "../services/ingestion/fetchNewsAPI.js";
import { filterSignals } from "../services/processing/filterSignals.js";
import { summarizeSignals } from "../services/ai/summarizeSignals.js";
import { saveSignals } from "../services/storage/saveSignals.js";
import { enrichArticles } from "../services/processing/enrichArticles.js";
import { deduplicateArticles } from "../services/processing/deduplicateArticles.js";
import { clusterSignals } from "../services/processing/clusterSignals.js";
import { filterRecentArticles } from "../utils/filterRecentArticles.js";

export async function updateNewsPipeline() {
  if (req.headers.authorization !== `Bearer ${process.env.CRON_SECRET}`) {
    return res.status(401).json({ error: "Unauthorized" });
  }
  console.log("---- Kagami Pipeline Start ----");

  try {
    const [rssArticles, apiArticles] = await Promise.all([
      fetchNews(),
      fetchNewsAPI(),
    ]);

    const articles = [...rssArticles, ...apiArticles];
    console.log(`[PIPELINE] fetched ${articles.length} articles`);

    if (!articles.length) return;

    const recentArticles = filterRecentArticles(articles);

    console.log(`[TIME_FILTER] ${articles.length} → ${recentArticles.length}`);

    // Deduplicate articles
    const uniqueArticles = deduplicateArticles(recentArticles);
    console.log(`[DEDUP] ${recentArticles.length} → ${uniqueArticles.length}`);

    if (!uniqueArticles.length) return;

    const clusteredArticles = clusterSignals(uniqueArticles);
    console.log(
      `[CLUSTER] ${uniqueArticles.length} → ${clusteredArticles.length}`,
    );

    if (!clusteredArticles.length) return;

    const signals = await filterSignals(clusteredArticles);
    console.log(`[PIPELINE] selected ${signals.length} signals`);

    if (!signals.length) return;

    const enriched = await enrichArticles(signals);
    console.log(`[PIPELINE] extracted ${enriched.length} articles`);

    if (!enriched.length) return;

    const summaries = await summarizeSignals(enriched);
    console.log(`[PIPELINE] generated ${summaries.length} summaries`);

    if (!summaries.length) return;

    await saveSignals(summaries);

    console.log("---- Kagami Pipeline Complete ----");
  } catch (err) {
    console.error("[PIPELINE_FATAL]", err);
  }
}
