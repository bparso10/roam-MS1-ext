import { AIProviderInterface } from "./base";
import { OpenAIProvider } from "./openai";
import { AnthropicProvider } from "./anthropic";
import { GeminiProvider } from "./gemini";
import type { AIProvider } from "../types";

export { OpenAIProvider, AnthropicProvider, GeminiProvider };
export type { AIProviderInterface, AIStreamCallbacks, AIRequestOptions } from "./base";

export function createProvider(
  provider: AIProvider,
  apiKey: string,
  model?: string
): AIProviderInterface {
  switch (provider) {
    case "openai":
      return new OpenAIProvider(apiKey, model);
    case "anthropic":
      return new AnthropicProvider(apiKey, model);
    case "gemini":
      return new GeminiProvider(apiKey, model);
    default:
      throw new Error(`Unknown provider: ${provider}`);
  }
}

export function getDefaultModel(provider: AIProvider): string {
  switch (provider) {
    case "openai":
      return "gpt-4o";
    case "anthropic":
      return "claude-sonnet-4-20250514";
    case "gemini":
      return "gemini-2.0-flash";
  }
}

export function getAvailableModels(provider: AIProvider): string[] {
  switch (provider) {
    case "openai":
      return ["gpt-4o", "gpt-4o-mini", "gpt-4-turbo", "gpt-3.5-turbo"];
    case "anthropic":
      return ["claude-sonnet-4-20250514", "claude-haiku-4-5-20251001", "claude-opus-4-20250514"];
    case "gemini":
      return ["gemini-2.0-flash", "gemini-2.5-pro-preview-05-06", "gemini-2.5-flash-preview-04-17"];
  }
}
