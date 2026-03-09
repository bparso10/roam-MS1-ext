import { AIProviderInterface, AIRequestOptions, AIStreamCallbacks } from "./base";

export class AnthropicProvider implements AIProviderInterface {
  name = "Anthropic";
  private apiKey: string;
  private model: string;

  constructor(apiKey: string, model: string = "claude-sonnet-4-20250514") {
    this.apiKey = apiKey;
    this.model = model;
  }

  getAvailableModels(): string[] {
    return [
      "claude-sonnet-4-20250514",
      "claude-haiku-4-5-20251001",
      "claude-opus-4-20250514",
    ];
  }

  async sendMessage(options: AIRequestOptions, callbacks: AIStreamCallbacks): Promise<void> {
    try {
      // Separate system message from conversation messages
      const systemMsg = options.messages.find((m) => m.role === "system");
      const conversationMsgs = options.messages.filter((m) => m.role !== "system");

      const body: any = {
        model: this.model,
        max_tokens: options.maxTokens ?? 4096,
        stream: true,
        messages: conversationMsgs.map((m) => ({
          role: m.role,
          content: m.content,
        })),
      };

      if (systemMsg) {
        body.system = systemMsg.content;
      }

      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-api-key": this.apiKey,
          "anthropic-version": "2023-06-01",
          "anthropic-dangerous-direct-browser-access": "true",
        },
        body: JSON.stringify(body),
      });

      if (!response.ok) {
        const err = await response.text();
        throw new Error(`Anthropic API error (${response.status}): ${err}`);
      }

      const reader = response.body?.getReader();
      if (!reader) throw new Error("No response body");

      const decoder = new TextDecoder();
      let fullText = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value, { stream: true });
        const lines = chunk.split("\n");

        for (const line of lines) {
          if (!line.startsWith("data: ")) continue;
          const data = line.slice(6).trim();

          try {
            const parsed = JSON.parse(data);
            if (parsed.type === "content_block_delta" && parsed.delta?.text) {
              fullText += parsed.delta.text;
              callbacks.onToken(parsed.delta.text);
            }
          } catch {
            // skip malformed chunks
          }
        }
      }

      callbacks.onComplete(fullText);
    } catch (error: any) {
      callbacks.onError(error);
    }
  }
}
