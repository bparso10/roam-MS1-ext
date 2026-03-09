import React from "react";
import type { AIProvider } from "../types";
import { getAvailableModels, getDefaultModel } from "../providers";

interface Settings {
  provider: AIProvider;
  model: string;
  openaiKey: string;
  anthropicKey: string;
  geminiKey: string;
  systemPrompt: string;
}

interface Props {
  settings: Settings;
  onSave: (settings: Settings) => void;
  onClose: () => void;
}

const PROVIDER_LABELS: Record<AIProvider, string> = {
  openai: "OpenAI",
  anthropic: "Anthropic",
  gemini: "Google Gemini",
};

export function SettingsModal({ settings, onSave, onClose }: Props) {
  const [local, setLocal] = React.useState<Settings>({ ...settings });

  const update = (key: keyof Settings, value: any) => {
    setLocal((prev) => {
      const next = { ...prev, [key]: value };
      // Auto-update model when provider changes
      if (key === "provider") {
        next.model = getDefaultModel(value as AIProvider);
      }
      return next;
    });
  };

  const currentApiKey = () => {
    switch (local.provider) {
      case "openai": return local.openaiKey;
      case "anthropic": return local.anthropicKey;
      case "gemini": return local.geminiKey;
    }
  };

  const setCurrentApiKey = (val: string) => {
    switch (local.provider) {
      case "openai": update("openaiKey", val); break;
      case "anthropic": update("anthropicKey", val); break;
      case "gemini": update("geminiKey", val); break;
    }
  };

  const handleSave = () => {
    onSave(local);
    onClose();
  };

  return React.createElement(
    "div",
    { className: "rac-settings-overlay", onClick: onClose },
    React.createElement(
      "div",
      { className: "rac-settings-modal", onClick: (e: React.MouseEvent) => e.stopPropagation() },
      React.createElement("h3", { className: "rac-settings-title" }, "AI Chat Settings"),

      // Provider select
      React.createElement(
        "div",
        { className: "rac-settings-group" },
        React.createElement("label", null, "Provider"),
        React.createElement(
          "select",
          {
            className: "rac-select",
            value: local.provider,
            onChange: (e: React.ChangeEvent<HTMLSelectElement>) =>
              update("provider", e.target.value as AIProvider),
          },
          ...Object.entries(PROVIDER_LABELS).map(([key, label]) =>
            React.createElement("option", { key, value: key }, label)
          )
        )
      ),

      // Model select
      React.createElement(
        "div",
        { className: "rac-settings-group" },
        React.createElement("label", null, "Model"),
        React.createElement(
          "select",
          {
            className: "rac-select",
            value: local.model,
            onChange: (e: React.ChangeEvent<HTMLSelectElement>) =>
              update("model", e.target.value),
          },
          ...getAvailableModels(local.provider).map((m) =>
            React.createElement("option", { key: m, value: m }, m)
          )
        )
      ),

      // API Key
      React.createElement(
        "div",
        { className: "rac-settings-group" },
        React.createElement("label", null, `${PROVIDER_LABELS[local.provider]} API Key`),
        React.createElement("input", {
          className: "rac-input",
          type: "password",
          placeholder: "Enter your API key...",
          value: currentApiKey(),
          onChange: (e: React.ChangeEvent<HTMLInputElement>) => setCurrentApiKey(e.target.value),
        })
      ),

      // System prompt
      React.createElement(
        "div",
        { className: "rac-settings-group" },
        React.createElement("label", null, "System Prompt"),
        React.createElement("textarea", {
          className: "rac-textarea rac-system-prompt",
          value: local.systemPrompt,
          onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) =>
            update("systemPrompt", e.target.value),
          rows: 4,
          placeholder: "Custom instructions for the AI...",
        })
      ),

      // Buttons
      React.createElement(
        "div",
        { className: "rac-settings-actions" },
        React.createElement(
          "button",
          { className: "rac-btn rac-btn-secondary", onClick: onClose },
          "Cancel"
        ),
        React.createElement(
          "button",
          { className: "rac-btn rac-btn-primary", onClick: handleSave },
          "Save"
        )
      )
    )
  );
}

export type { Settings };
