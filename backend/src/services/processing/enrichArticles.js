import { extractArticle } from "./extractArticle.js";

export async function enrichArticles(articles) {
  const tasks = articles.map(async (article) => {
    try {
      const extracted = await extractArticle(article.url);

      if (!extracted) return null;

      return {
        ...article,
        content: extracted.content,
      };
    } catch (err) {
      console.log(`[EXTRACT_FAIL] ${article.url}`);
      return null;
    }
  });

  const results = await Promise.all(tasks);

  return results.filter(Boolean);
}
