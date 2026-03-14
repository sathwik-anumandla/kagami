import stringSimilarity from "string-similarity";

function normalizeTitle(title) {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, "")
    .replace(/\b(the|a|an|for|with|to|in|on)\b/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

export function deduplicateArticles(articles) {
  const unique = [];

  for (const article of articles) {
    const normalizedTitle = normalizeTitle(article.title);

    const duplicate = unique.find((existing) => {
      const similarity = stringSimilarity.compareTwoStrings(
        normalizedTitle,
        normalizeTitle(existing.title),
      );

      return similarity > 0.7; // slightly lower threshold
    });

    if (duplicate) {
      console.log(`[DEDUP_MATCH] "${article.title}"`);
      duplicate.sources = duplicate.sources || [duplicate.source];
      duplicate.sources.push(article.source);
    } else {
      unique.push({
        ...article,
        sources: [article.source],
      });
    }
  }

  return unique;
}
