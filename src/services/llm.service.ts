import { z } from "zod";

const LLMResponseSchema = z.object({
  success: z.boolean(),
  content: z.string(),
  error: z.string().optional(),
});

type LLMResponse = z.infer<typeof LLMResponseSchema>;

interface OpenAIChatResponse {
  choices: Array<{ message: { content: string } }>;
}

export class LlmService {
  private apiKey: string;
  private model: string;
  private apiUrl: string;

  constructor() {
    this.apiKey = process.env.OPENAI_API_KEY || "";
    this.model = process.env.OPENAI_MODEL || "gpt-4-turbo";
    this.apiUrl = process.env.OPENAI_API_URL || "https://api.openai.com/v1/chat/completions";
  }

  async generateHomeownerReport(prompt: string): Promise<LLMResponse> {
    if (!this.apiKey) {
      console.error("⚠️  OPENAI_API_KEY not configured. Caller will use template fallback.");
      return { success: false, content: "", error: "No API key configured" };
    }

    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 30000);

      const response = await fetch(this.apiUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${this.apiKey}`,
        },
        body: JSON.stringify({
          model: this.model,
          messages: [
            {
              role: "system",
              content:
                "You are a solar energy advisor helping Indian homeowners understand their rooftop solar potential and PM Surya Ghar subsidy eligibility. Provide clear, actionable recommendations.",
            },
            { role: "user", content: prompt },
          ],
          temperature: 0.7,
          max_tokens: 1500,
        }),
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        const errorBody = await response.text();
        console.error(`OpenAI API error (${response.status}):`, errorBody);
        return { success: false, content: "", error: `API returned ${response.status}` };
      }

      const data = (await response.json()) as OpenAIChatResponse;

      if (!data.choices || !data.choices[0]?.message?.content) {
        console.error("Unexpected OpenAI response structure:", data);
        return { success: false, content: "", error: "Invalid response structure" };
      }

      return { success: true, content: data.choices[0].message.content };
    } catch (error: unknown) {
      const errorMsg = error instanceof Error ? error.message : String(error);
      if (errorMsg.includes("AbortError")) {
        console.error("OpenAI API request timed out (30s)");
      } else {
        console.error("Failed to call OpenAI API:", errorMsg);
      }
      return { success: false, content: "", error: errorMsg };
    }
  }
}

export const llmService = new LlmService();
