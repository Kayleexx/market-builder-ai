import OpenAI from "openai";
import { config } from "dotenv";
import { ChatCompletionMessageParam } from "openai/resources/chat/completions";

config();

console.log("Using key:", process.env.OPENAI_API_KEY);

const openai = new OpenAI({
  baseURL: "https://openrouter.ai/api/v1",
  apiKey: process.env.OPENAI_API_KEY,
  defaultHeaders: {
    "HTTP-Referer": "https://my-project-url.com", // optional
    "X-Title": "MarketBuilder AI", // optional
  },
});

interface LLMResponse {
  success: boolean;
  output?: string | undefined;
  error?: string | undefined;
  usage?: {
    promptTokens: number;
    completionTokens: number;
    totalTokens: number;
  } | undefined;
}

type MessageInput = string | { role: "system" | "user" | "assistant", content: string }[];

export async function generateWithLLM(input: MessageInput, retries = 2): Promise<LLMResponse> {
  const messages: ChatCompletionMessageParam[] = typeof input === "string"
    ? [{ role: "user", content: input }]
    : input.map((m) => ({
        role: m.role,
        content: m.content,
      })) as ChatCompletionMessageParam[];

  try {
    const response = await openai.chat.completions.create({
      model: "mistralai/mistral-7b-instruct",
      messages,
      temperature: 0.3,
    });

    const usage = response.usage;

    return {
      success: true,
      output: response.choices?.[0]?.message?.content ?? undefined,
      usage: usage && {
        promptTokens: usage.prompt_tokens,
        completionTokens: usage.completion_tokens,
        totalTokens: usage.total_tokens,
      },
    };
  } catch (err: any) {
    console.error("LLM call failed:", err.message);

    if (retries > 0) {
      console.log(`Retrying LLM call... (${retries})`);
      return await generateWithLLM(input, retries - 1);
    }

    return {
      success: false,
      error: err.message,
    };
  }
}

export async function getStrategyCodeFromLLM(strategy: string): Promise<LLMResponse> {
  const prompt = `
Convert the following natural language trading strategy into a TypeScript function using TA-lib indicators.

Only return valid TypeScript code. Don't add any explanations or markdown.

Strategy:
${strategy}
`.trim();

  return await generateWithLLM(prompt);
}
