import React from "react";

interface Props {
  onSend: (message: string) => void;
  disabled: boolean;
  onIncludeContext: () => void;
  contextIncluded: boolean;
}

export function ChatInput({ onSend, disabled, onIncludeContext, contextIncluded }: Props) {
  const [text, setText] = React.useState("");
  const textareaRef = React.useRef<HTMLTextAreaElement>(null);

  const handleSend = () => {
    const trimmed = text.trim();
    if (!trimmed || disabled) return;
    onSend(trimmed);
    setText("");
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleInput = () => {
    const el = textareaRef.current;
    if (el) {
      el.style.height = "auto";
      el.style.height = Math.min(el.scrollHeight, 150) + "px";
    }
  };

  return React.createElement(
    "div",
    { className: "rac-input-container" },
    React.createElement(
      "div",
      { className: "rac-input-toolbar" },
      React.createElement(
        "button",
        {
          className: `rac-context-btn ${contextIncluded ? "rac-context-active" : ""}`,
          onClick: onIncludeContext,
          title: contextIncluded
            ? "Page context included — click to remove"
            : "Include current page as context",
        },
        React.createElement(
          "svg",
          { width: 14, height: 14, viewBox: "0 0 16 16", fill: "currentColor" },
          React.createElement("path", {
            d: "M4 0h8a2 2 0 012 2v12a2 2 0 01-2 2H4a2 2 0 01-2-2V2a2 2 0 012-2zm0 1.5A.5.5 0 003.5 2v12a.5.5 0 00.5.5h8a.5.5 0 00.5-.5V2a.5.5 0 00-.5-.5H4zM5 4h6v1H5V4zm0 3h6v1H5V7zm0 3h4v1H5v-1z",
          })
        ),
        contextIncluded ? " Page context ✓" : " Add page context"
      )
    ),
    React.createElement(
      "div",
      { className: "rac-input-row" },
      React.createElement("textarea", {
        ref: textareaRef,
        className: "rac-textarea",
        placeholder: "Ask anything about your notes...",
        value: text,
        onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => setText(e.target.value),
        onKeyDown: handleKeyDown,
        onInput: handleInput,
        disabled,
        rows: 1,
      }),
      React.createElement(
        "button",
        {
          className: "rac-send-btn",
          onClick: handleSend,
          disabled: disabled || !text.trim(),
          title: "Send message (Enter)",
        },
        React.createElement(
          "svg",
          { width: 18, height: 18, viewBox: "0 0 24 24", fill: "currentColor" },
          React.createElement("path", {
            d: "M2.01 21L23 12 2.01 3 2 10l15 2-15 2z",
          })
        )
      )
    )
  );
}
