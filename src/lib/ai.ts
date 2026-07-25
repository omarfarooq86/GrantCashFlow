import OpenAI from "openai";

// DeepSeek API is OpenAI-compatible — we use the standard OpenAI SDK
export const deepseek = new OpenAI({
  baseURL: "https://api.deepseek.com/v1",
  apiKey: process.env.DEEPSEEK_API_KEY!,
});

// Model configuration for different tasks
export const AI_MODELS = {
  draft: "deepseek-v4-pro",    // DeepSeek-V3 — fast, cheap, high quality
  final: "deepseek-v4-pro",    // Same model, different prompt for polish
  classify: "deepseek-v4-pro", // Grant matching and categorization
} as const;

// Token limits
export const AI_LIMITS = {
  maxOutputTokens: 8192,
  temperature: 0.7,
} as const;

// Pricing reference (July 2026):
// DeepSeek-V3: ~$0.27/M input, ~$1.10/M output tokens
// A full grant proposal costs roughly $0.01–0.03
