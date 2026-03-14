import { GoogleGenAI } from "@google/genai";
import { retry } from "../../utils/retry.js";
import dotenv from "dotenv";

dotenv.config();

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
export async function filterSignals(articles) {
  const articleList = articles.map((a, i) => `${i + 1}. ${a.title}`).join("\n");
  const prompt = `
You are a technology intelligence analyst identifying important signals for founders, engineers, and builders.

You will be given a list of technology news articles.

Your task is to select only the articles that represent meaningful developments in the technology ecosystem.

Audience:
- startup founders
- venture capital investors
- software engineers
- technical builders
- product leaders

A signal is a development that changes the capabilities, economics,
or direction of the technology ecosystem.

Signals that matter to founders, VCs, and builders include:

• new AI models or research breakthroughs
• major infrastructure or cloud platform changes
• new developer tools or programming capabilities
• large startup funding rounds in important sectors
• major open source releases
• hardware innovations affecting compute
• policy changes affecting technology
• platform shifts that create new startup opportunities

Avoid selecting:

• product marketing announcements
• minor feature updates
• opinion articles
• press coverage with little technical substance
• consumer gadget news
• generic tech culture news

Articles from primary sources (OpenAI, Nvidia, AWS, research labs,
major engineering blogs) may represent stronger signals.

First identify which developments significantly affect the technology ecosystem.

Then select the most important signals.

Select between 10 and 15 signals.
Never return fewer than 10 unless the list is extremely small.

Return ONLY the numbers.

Example:
3,7,12,18

Articles:
${articleList}
`

  const response = await retry(() =>
    ai.models.generateContent({
      model: "gemini-3.1-flash-lite-preview",
      contents: prompt,
    }),
  );

  const text = response.text;

  const indexes = text
    .replace(/[^\d,]/g, "")
    .split(",")
    .map((n) => parseInt(n.trim()) - 1)
    .filter((n) => !isNaN(n));

  return indexes.map((i) => articles[i]);
}
