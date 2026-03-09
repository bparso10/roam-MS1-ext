import React from "react";
import type { ChatMessage, AIProvider } from "../types";
import { ChatMessageComponent } from "./ChatMessage";
import { ChatInput } from "./ChatInput";
import { SettingsModal, type Settings } from "./SettingsModal";
import { createProvider, getDefaultModel } from "../providers";
import { getCurrentPageUid, getFullPageContent, getPageTitleByUid } from "../utils/roam-api";

const STORAGE_KEY = "roam-ai-chat-settings";

function loadSettings(): Settings {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) return JSON.parse(stored);
  } catch {}
  return {
    provider: "openai",
    model: "gpt-4o",
    openaiKey: "",
    anthropicKey: "",
    geminiKey: "",
    systemPrompt:
      "You are a helpful AI assistant integrated into Roam Research. Help the user with their notes, research, and thinking. When given page context, reference specific blocks and ideas. Format responses using markdown.",
  };
}

function saveSettings(settings: Settings) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
}

function getApiKey(settings: Settings): string {
  switch (settings.provider) {
    case "openai": return settings.openaiKey;
    case "anthropic": return settings.anthropicKey;
    case "gemini": return settings.geminiKey;
  }
}

export function ChatSidebar() {
  const [messages, setMessages] = React.useState<ChatMessage[]>([]);
  const [isStreaming, setIsStreaming] = React.useState(false);
  const [showSettings, setShowSettings] = React.useState(false);
  const [settings, setSettings] = React.useState<Settings>(loadSettings);
  const [contextIncluded, setContextIncluded] = React.useState(false);
  const [pageContext, setPageContext] = React.useState<string | null>(null);
  const [error, setError] = React.useState<string | null>(null);
  const messagesEndRef = React.useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  React.useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleIncludeContext = () => {
    if (contextIncluded) {
      setContextIncluded(false);
      setPageContext(null);
      return;
    }
    const uid = getCurrentPageUid();
    if (uid) {
      const content = getFullPageContent(uid);
      const title = getPageTitleByUid(uid);
      setPageContext(content);
      setContextIncluded(true);
      setError(null);
    } else {
      setError("No page is currently open. Navigate to a page first.");
    }
  };

  const handleSaveSettings = (newSettings: Settings) => {
    setSettings(newSettings);
    saveSettings(newSettings);
  };

  const handleSend = async (text: string) => {
    const apiKey = getApiKey(settings);
    if (!apiKey) {
      setShowSettings(true);
      setError("Please set your API key in settings first.");
      return;
    }

    setError(null);

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: "user",
      content: text,
      timestamp: Date.now(),
    };

    const assistantMessage: ChatMessage = {
      id: (Date.now() + 1).toString(),
      role: "assistant",
      content: "",
      timestamp: Date.now(),
      isStreaming: true,
    };

    setMessages((prev) => [...prev, userMessage, assistantMessage]);
    setIsStreaming(true);

    // Build messages array for the AI
    const aiMessages: Array<{ role: "system" | "user" | "assistant"; content: string }> = [];

    // System prompt
    let systemContent = settings.systemPrompt;
    if (contextIncluded && pageContext) {
      systemContent += `\n\n--- CURRENT PAGE CONTEXT ---\n${pageContext}\n--- END PAGE CONTEXT ---`;
    }
    aiMessages.push({ role: "system", content: systemContent });

    // Add conversation history (excluding the streaming placeholder)
    const allMsgs = [...messages, userMessage];
    for (const msg of allMsgs) {
      if (msg.role === "user" || msg.role === "assistant") {
        aiMessages.push({ role: msg.role, content: msg.content });
      }
    }

    try {
      const provider = createProvider(settings.provider, apiKey, settings.model);

      await provider.sendMessage(
        { messages: aiMessages },
        {
          onToken: (token) => {
            setMessages((prev) => {
              const updated = [...prev];
              const last = updated[updated.length - 1];
              if (last.role === "assistant") {
                updated[updated.length - 1] = {
                  ...last,
                  content: last.content + token,
                };
              }
              return updated;
            });
          },
          onComplete: (_fullText) => {
            setMessages((prev) => {
              const updated = [...prev];
              const last = updated[updated.length - 1];
              if (last.role === "assistant") {
                updated[updated.length - 1] = { ...last, isStreaming: false };
              }
              return updated;
            });
            setIsStreaming(false);
          },
          onError: (err) => {
            setError(err.message);
            setMessages((prev) => {
              const updated = [...prev];
              const last = updated[updated.length - 1];
              if (last.role === "assistant" && !last.content) {
                // Remove empty assistant message on error
                return updated.slice(0, -1);
              }
              if (last.role === "assistant") {
                updated[updated.length - 1] = { ...last, isStreaming: false };
              }
              return updated;
            });
            setIsStreaming(false);
          },
        }
      );
    } catch (err: any) {
      setError(err.message);
      setIsStreaming(false);
    }
  };

  const handleClear = () => {
    setMessages([]);
    setError(null);
  };

  const currentPageTitle = React.useMemo(() => {
    const uid = getCurrentPageUid();
    return uid ? getPageTitleByUid(uid) : null;
  }, [contextIncluded]);

  return React.createElement(
    "div",
    { className: "rac-sidebar" },

    // Header
    React.createElement(
      "div",
      { className: "rac-header" },
      React.createElement(
        "div",
        { className: "rac-header-left" },
        React.createElement(
          "svg",
          { width: 18, height: 18, viewBox: "0 0 24 24", fill: "currentColor", className: "rac-logo" },
          React.createElement("path", {
            d: "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z",
          })
        ),
        React.createElement("span", { className: "rac-header-title" }, "AI Chat")
      ),
      React.createElement(
        "div",
        { className: "rac-header-right" },
        React.createElement(
          "button",
          {
            className: "rac-icon-btn",
            onClick: handleClear,
            title: "Clear conversation",
          },
          React.createElement(
            "svg",
            { width: 16, height: 16, viewBox: "0 0 24 24", fill: "currentColor" },
            React.createElement("path", {
              d: "M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z",
            })
          )
        ),
        React.createElement(
          "button",
          {
            className: "rac-icon-btn",
            onClick: () => setShowSettings(true),
            title: "Settings",
          },
          React.createElement(
            "svg",
            { width: 16, height: 16, viewBox: "0 0 24 24", fill: "currentColor" },
            React.createElement("path", {
              d: "M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58c.18-.14.23-.41.12-.61l-1.92-3.32c-.12-.22-.37-.29-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54c-.04-.24-.24-.41-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96c-.22-.08-.47 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.05.3-.07.62-.07.94s.02.64.07.94l-2.03 1.58c-.18.14-.23.41-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6 3.6z",
            })
          )
        )
      )
    ),

    // Context badge
    contextIncluded && currentPageTitle
      ? React.createElement(
          "div",
          { className: "rac-context-badge" },
          React.createElement(
            "svg",
            { width: 12, height: 12, viewBox: "0 0 16 16", fill: "currentColor" },
            React.createElement("path", {
              d: "M4 0h8a2 2 0 012 2v12a2 2 0 01-2 2H4a2 2 0 01-2-2V2a2 2 0 012-2z",
            })
          ),
          ` Context: ${currentPageTitle}`,
          React.createElement(
            "button",
            {
              className: "rac-context-remove",
              onClick: () => { setContextIncluded(false); setPageContext(null); },
            },
            "×"
          )
        )
      : null,

    // Error banner
    error
      ? React.createElement(
          "div",
          { className: "rac-error" },
          error,
          React.createElement(
            "button",
            { className: "rac-error-close", onClick: () => setError(null) },
            "×"
          )
        )
      : null,

    // Messages area
    React.createElement(
      "div",
      { className: "rac-messages" },
      messages.length === 0
        ? React.createElement(
            "div",
            { className: "rac-empty" },
            React.createElement(
              "div",
              { className: "rac-empty-icon" },
              React.createElement(
                "svg",
                { width: 48, height: 48, viewBox: "0 0 24 24", fill: "currentColor", opacity: 0.3 },
                React.createElement("path", {
                  d: "M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H6l-2 2V4h16v12z",
                })
              )
            ),
            React.createElement("p", { className: "rac-empty-title" }, "Start a conversation"),
            React.createElement(
              "p",
              { className: "rac-empty-subtitle" },
              "Ask questions about your notes, brainstorm ideas, or get help writing."
            ),
            React.createElement(
              "p",
              { className: "rac-empty-hint" },
              'Tip: Click "Add page context" to include the current page in your conversation.'
            )
          )
        : messages.map((msg) =>
            React.createElement(ChatMessageComponent, { key: msg.id, message: msg })
          ),
      React.createElement("div", { ref: messagesEndRef })
    ),

    // Input
    React.createElement(ChatInput, {
      onSend: handleSend,
      disabled: isStreaming,
      onIncludeContext: handleIncludeContext,
      contextIncluded,
    }),

    // Settings modal
    showSettings
      ? React.createElement(SettingsModal, {
          settings,
          onSave: handleSaveSettings,
          onClose: () => setShowSettings(false),
        })
      : null
  );
}
