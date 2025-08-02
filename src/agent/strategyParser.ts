import { generateWithLLM } from "./llmClient";

export interface ParsedStrategy {
  indicators: string[];
  conditions: string[];
  action: string;
}

function cleanLLMJson(raw: string): string {
  return raw
    .replace(/\/\/.*$/gm, "")        // Remove JS-style comments
    .replace(/,\s*}/g, "}")          // Remove trailing commas before }
    .replace(/,\s*]/g, "]")          // Remove trailing commas before ]
    .trim();
}

function extractFirstJsonBlock(text: string): string {
  const match = text.match(/\{[\s\S]*?\}/);
  return match ? match[0] : "";
}

export async function parseStrategy(naturalLanguage: string): Promise<ParsedStrategy> {
  const prompt = `
You are a Solana trading assistant AI.
Parse the following strategy into:
- indicators (functions used like getMarketCap, getTokenAge, etc.)
- conditions (as valid TypeScript expressions using those functions)
- action (as a function call, like buyToken(url))

The following trading functions are available:
- getTokenPrice(url)
- getMarketCap(url)
- getTokenAge(url)
- getHolderDistribution(url)
- checkSocialPresence(url)
- getRSI(url)
- getEMA(url, period)

Assume 'url' is a string like "pump.fun/abcd".

Respond ONLY with a valid JSON object like:
{
  "indicators": ["getMarketCap", "getTokenAge", "checkSocialPresence"],
  "conditions": [
    "getMarketCap(url) > 10000",
    "getTokenAge(url) < 7",
    "checkSocialPresence(url)"
  ],
  "action": "buyToken(url)"
}

Strategy: """${naturalLanguage}"""
`;

  const { success, output, error } = await generateWithLLM(prompt);

  if (!success || !output) {
    throw new Error("LLM failed to parse strategy: " + (error ?? "Unknown error"));
  }

  try {
    const jsonBlock = extractFirstJsonBlock(output);
    const cleaned = cleanLLMJson(jsonBlock);
    return JSON.parse(cleaned);
  } catch (e) {
    throw new Error("Invalid JSON from LLM: " + output);
  }
}
