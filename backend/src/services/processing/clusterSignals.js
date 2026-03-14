import stringSimilarity from "string-similarity";

function normalizeTitle(title) {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, "")
    .replace(/\b(the|a|an|for|with|to|in|on)\b/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

export function clusterSignals(articles) {
  const clusters = [];

  for (const article of articles) {
    const normalized = normalizeTitle(article.title);

    let matchedCluster = null;

    for (const cluster of clusters) {
      const similarity = stringSimilarity.compareTwoStrings(
        normalized,
        normalizeTitle(cluster.title),
      );

      if (similarity > 0.65) {
        matchedCluster = cluster;
        break;
      }
    }

    if (matchedCluster) {
      matchedCluster.sources.push(article.source);
      matchedCluster.urls.push(article.url);
    } else {
      clusters.push({
        title: article.title,
        sources: [article.source],
        urls: [article.url],
        ...article,
      });
    }
  }

  return clusters;
}
