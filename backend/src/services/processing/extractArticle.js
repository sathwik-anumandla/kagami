import { extract } from "@extractus/article-extractor";
import { JSDOM } from "jsdom";
import { Readability } from "@mozilla/readability";
import axios from "axios";

export async function extractArticle(url) {
  // Primary extractor
  try {
    const article = await extract(url);

    if (article && article.content) {
      return {
        title: article.title,
        content: article.content.slice(0, 4000),
      };
    }
  } catch (err) {
    console.log("[PRIMARY_EXTRACT_FAIL]", url);
  }

  // Readability fallback
  try {
    const res = await axios.get(url, {
      headers: {
        "User-Agent": "Mozilla/5.0 KagamiBot",
      },
    });

    const dom = new JSDOM(res.data, { url });

    const reader = new Readability(dom.window.document);

    const article = reader.parse();

    if (article && article.textContent) {
      return {
        title: article.title,
        content: article.textContent.slice(0, 4000),
      };
    }
  } catch (err) {
    console.log("[READABILITY_FAIL]", url);
  }

  return null;
}
