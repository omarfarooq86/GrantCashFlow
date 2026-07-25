import OpenAI from "openai";

// Use OmniRoute gateway if available (local), otherwise direct DeepSeek
const baseURL = process.env.OMNIROUTE_URL
  ? `${process.env.OMNIROUTE_URL}/v1`
  : "https://api.deepseek.com/v1";

const apiKey = process.env.OMNIROUTE_URL
  ? "omniroute" // OmniRoute doesn't need a real key from the client
  : process.env.DEEPSEEK_API_KEY!;

export const deepseek = new OpenAI({ baseURL, apiKey });

// Model names — OmniRoute auto-routes to the best provider
export const AI_MODELS = {
  draft: "deepseek-v4-pro",
  final: "deepseek-v4-pro",
  classify: "deepseek-v4-flash",
} as const;

export const AI_LIMITS = {
  maxOutputTokens: 8192,
  temperature: 0.7,
} as const;
