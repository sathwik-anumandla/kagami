import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

// export const

// model = ai.GenerativeModel({
//   model: "gemini-3-flash-preview"
// });
