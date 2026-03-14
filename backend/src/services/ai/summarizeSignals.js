import { GoogleGenAI } from "@google/genai";
import { retry } from "../../utils/retry.js";
import dotenv from "dotenv";

dotenv.config();

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function summarizeSignals(articles) {
  const articleList = articles
    .map((a, i) => {
      return `
Article ${i + 1}

Title: ${a.title}
Source: ${a.source}
URL: ${a.url}

Content:
${a.content}
`;
    })
    .join("\n");

  const prompt = `
You are a technology intelligence analyst generating signals for founders and engineers.

Your job is to analyze technology developments and present them as concise signals.

Audience:
- startup founders
- venture capital investors
- software engineers
- technical builders
- product leaders

You will be given several articles that have already been selected as important signals.

For every article provided, you must generate one signal.

Do not skip any articles.

Return exactly one signal per article.

When writing the signal, prioritize insights useful to founders,
engineers, and investors such as:

• new technological capabilities
• infrastructure or cost changes
• emerging startup opportunities
• developer productivity improvements
• ecosystem or platform shifts

Focus on developments affecting:
- AI
- developer tools
- infrastructure
- startups
- open source
- hardware
- cloud platforms
- security
- policy affecting technology

title:
A clear and concise headline describing the development.

summary:
2-3 short sentences explaining what happened.

description:
A deeper explanation (10-15 sentences) describing the development in more detail.
Focus on what the technology is, who built it, how it works, and the broader context.

why_it_matters:
3-5 sentences explaining the strategic importance for founders,
engineers, or builders.

tags:
Choose 2-3 tags from this list:

AI
Startups
Infrastructure
DeveloperTools
OpenSource
Hardware
Security
Cloud
Policy
Research
BigTech

score:
Importance score from 1 to 10.

Scoring guidelines:

10 → major industry shift or breakthrough
8–9 → significant product launch or research advancement
6–7 → notable development worth watching
4–5 → minor but relevant update
1–3 → low importance

Include the URL field exactly as provided for each article.

Return ONLY valid JSON.
Do not include markdown, explanations, or code blocks.

Example format:

[
{
"title": "",
"summary": "",
"description": "",
"why_it_matters": "",
"tags": [],
"score": 0,
"url": ""
}
]

Articles:
${articleList}
`;

  const result = await retry(() =>
    ai.models.generateContent({
      model: "gemini-3.1-flash-lite-preview",
      contents: prompt,
    }),
  );

  const text = result.text;

  try {
    const parsed = JSON.parse(text);

    return parsed.map((signal, i) => {
      const article = articles[i];

      return {
        title: signal.title,
        summary: signal.summary,
        description: signal.description,
        why_it_matters: signal.why_it_matters || "",
        tags: signal.tags || [],
        score: signal.score || 5,

        // attach article metadata
        url: article.url,
        source: article.source || "Unknown",
        sources: (article.sources || [article.source]).filter(Boolean),
        category: article.category || "tech_news",
        published_at: article.published_at || null,
      };
    });
  } catch (err) {
    console.error("JSON parse failed:", text);
    return [];
  }
}
