import Parser from "rss-parser";
import { SOURCES } from "../../config/sources.js";

const parser = new Parser({
  timeout: 15000,
  headers: {
    "User-Agent": "Mozilla/5.0 KagamiBot",
    Accept: "application/rss+xml, application/xml",
  },
});

export async function fetchNews() {
  const tasks = SOURCES.map(async (source) => {
    try {
      const feed = await parser.parseURL(source.url);

      return feed.items.slice(0, 30).map((item) => ({
        title: item.title,
        url: item.link,
        source: source.name,
        category: source.category,
        credibility: source.credibility,
        priority: source.priority,
        published_at: item.pubDate || item.isoDate,
      }));
    } catch (err) {
      console.error(`[SOURCE_FAIL] ${source.name}: ${err.message}`);
      return [];
    }
  });

  const results = await Promise.allSettled(tasks);

  return results
    .filter((r) => r.status === "fulfilled")
    .flatMap((r) => r.value);
}
