// Base AI provider interface and types

export interface AIStreamCallbacks {
  onToken: (token: string) => void;
  onComplete: (fullText: string) => void;
  onError: (error: Error) => void;
}

export interface AIRequestOptions {
  messages: Array<{ role: "system" | "user" | "assistant"; content: string }>;
  temperature?: number;
  maxTokens?: number;
  stream?: boolean;
}

export interface AIProviderInterface {
  name: string;
  sendMessage(options: AIRequestOptions, callbacks: AIStreamCallbacks): Promise<void>;
  getAvailableModels(): string[];
}
