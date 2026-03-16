export function filterRecentArticles(articles) {
  const now = Date.now();
  const hours24 = 24 * 60 * 60 * 1000;

  return articles.filter(article => {
    if (!article.published_at) return true;

    const published = new Date(article.published_at).getTime();

    return now - published <= hours24;
  });
}