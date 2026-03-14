import axios from "axios";

export async function fetchNewsAPI() {
  try {
    const res = await axios.get("https://newsapi.org/v2/everything", {
      params: {
        q: "AI OR technology OR startups OR developer",
        language: "en",
        sortBy: "publishedAt",
        pageSize: 40,
        apiKey: process.env.NEWS_API_KEY,
      },
    });

    return res.data.articles.map((article) => ({
      title: article.title,
      url: article.url,
      source: article.source.name,
      category: "tech_news",
      credibility: 7,
      priority: 7,
      published_at: article.publishedAt,
    }));
  } catch (err) {
    console.error("[NEWSAPI_FAIL]", err.message);
    return [];
  }
}
