import React from "react";
import type { ChatMessage as ChatMessageType } from "../types";

interface Props {
  message: ChatMessageType;
}

function formatMarkdown(text: string): string {
  // Bold
  let html = text.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>");
  // Italic
  html = html.replace(/\*(.*?)\*/g, "<em>$1</em>");
  // Inline code
  html = html.replace(/`([^`]+)`/g, '<code class="rac-inline-code">$1</code>');
  // Code blocks
  html = html.replace(
    /```(\w*)\n([\s\S]*?)```/g,
    (_match, lang, code) =>
      `<pre class="rac-code-block" data-lang="${lang}"><code>${escapeHtml(code.trim())}</code></pre>`
  );
  // Line breaks
  html = html.replace(/\n/g, "<br/>");
  return html;
}

function escapeHtml(text: string): string {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

export function ChatMessageComponent({ message }: Props) {
  const isUser = message.role === "user";

  return React.createElement(
    "div",
    {
      className: `rac-message ${isUser ? "rac-message-user" : "rac-message-assistant"}`,
    },
    React.createElement(
      "div",
      { className: "rac-message-header" },
      React.createElement(
        "span",
        { className: "rac-message-role" },
        isUser ? "You" : "AI"
      ),
    ),
    React.createElement("div", {
      className: "rac-message-content",
      dangerouslySetInnerHTML: { __html: formatMarkdown(message.content) },
    }),
    message.isStreaming
      ? React.createElement("span", { className: "rac-typing-indicator" }, "●●●")
      : null
  );
}
