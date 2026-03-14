import Parser from "rss-parser";
import { SOURCES } from "../../config/sources.js";

const parser = new Parser({
  headers: {
    "User-Agent": "Mozilla/5.0 KagamiBot"
  }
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

  const results = await Promise.all(tasks);

  return results.flat();

}

