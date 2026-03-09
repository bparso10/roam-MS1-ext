var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __commonJS = (cb, mod) => function __require() {
  return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// roam-external:react
var require_react = __commonJS({
  "roam-external:react"(exports, module) {
    module.exports = window.React;
  }
});

// src/components/ChatSidebar.tsx
var import_react4 = __toESM(require_react());

// src/components/ChatMessage.tsx
var import_react = __toESM(require_react());
function formatMarkdown(text) {
  let html = text.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>");
  html = html.replace(/\*(.*?)\*/g, "<em>$1</em>");
  html = html.replace(/`([^`]+)`/g, '<code class="rac-inline-code">$1</code>');
  html = html.replace(
    /```(\w*)\n([\s\S]*?)```/g,
    (_match, lang, code) => `<pre class="rac-code-block" data-lang="${lang}"><code>${escapeHtml(code.trim())}</code></pre>`
  );
  html = html.replace(/\n/g, "<br/>");
  return html;
}
function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}
function ChatMessageComponent({ message }) {
  const isUser = message.role === "user";
  return import_react.default.createElement(
    "div",
    {
      className: `rac-message ${isUser ? "rac-message-user" : "rac-message-assistant"}`
    },
    import_react.default.createElement(
      "div",
      { className: "rac-message-header" },
      import_react.default.createElement(
        "span",
        { className: "rac-message-role" },
        isUser ? "You" : "AI"
      )
    ),
    import_react.default.createElement("div", {
      className: "rac-message-content",
      dangerouslySetInnerHTML: { __html: formatMarkdown(message.content) }
    }),
    message.isStreaming ? import_react.default.createElement("span", { className: "rac-typing-indicator" }, "\u25CF\u25CF\u25CF") : null
  );
}

// src/components/ChatInput.tsx
var import_react2 = __toESM(require_react());
function ChatInput({ onSend, disabled, onIncludeContext, contextIncluded }) {
  const [text, setText] = import_react2.default.useState("");
  const textareaRef = import_react2.default.useRef(null);
  const handleSend = () => {
    const trimmed = text.trim();
    if (!trimmed || disabled)
      return;
    onSend(trimmed);
    setText("");
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
    }
  };
  const handleKeyDown = (e) => {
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
  return import_react2.default.createElement(
    "div",
    { className: "rac-input-container" },
    import_react2.default.createElement(
      "div",
      { className: "rac-input-toolbar" },
      import_react2.default.createElement(
        "button",
        {
          className: `rac-context-btn ${contextIncluded ? "rac-context-active" : ""}`,
          onClick: onIncludeContext,
          title: contextIncluded ? "Page context included \u2014 click to remove" : "Include current page as context"
        },
        import_react2.default.createElement(
          "svg",
          { width: 14, height: 14, viewBox: "0 0 16 16", fill: "currentColor" },
          import_react2.default.createElement("path", {
            d: "M4 0h8a2 2 0 012 2v12a2 2 0 01-2 2H4a2 2 0 01-2-2V2a2 2 0 012-2zm0 1.5A.5.5 0 003.5 2v12a.5.5 0 00.5.5h8a.5.5 0 00.5-.5V2a.5.5 0 00-.5-.5H4zM5 4h6v1H5V4zm0 3h6v1H5V7zm0 3h4v1H5v-1z"
          })
        ),
        contextIncluded ? " Page context \u2713" : " Add page context"
      )
    ),
    import_react2.default.createElement(
      "div",
      { className: "rac-input-row" },
      import_react2.default.createElement("textarea", {
        ref: textareaRef,
        className: "rac-textarea",
        placeholder: "Ask anything about your notes...",
        value: text,
        onChange: (e) => setText(e.target.value),
        onKeyDown: handleKeyDown,
        onInput: handleInput,
        disabled,
        rows: 1
      }),
      import_react2.default.createElement(
        "button",
        {
          className: "rac-send-btn",
          onClick: handleSend,
          disabled: disabled || !text.trim(),
          title: "Send message (Enter)"
        },
        import_react2.default.createElement(
          "svg",
          { width: 18, height: 18, viewBox: "0 0 24 24", fill: "currentColor" },
          import_react2.default.createElement("path", {
            d: "M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"
          })
        )
      )
    )
  );
}

// src/components/SettingsModal.tsx
var import_react3 = __toESM(require_react());

// src/providers/openai.ts
var OpenAIProvider = class {
  constructor(apiKey, model = "gpt-4o") {
    this.name = "OpenAI";
    this.apiKey = apiKey;
    this.model = model;
  }
  getAvailableModels() {
    return ["gpt-4o", "gpt-4o-mini", "gpt-4-turbo", "gpt-3.5-turbo"];
  }
  async sendMessage(options, callbacks) {
    try {
      const response = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${this.apiKey}`
        },
        body: JSON.stringify({
          model: this.model,
          messages: options.messages,
          temperature: options.temperature ?? 0.7,
          max_tokens: options.maxTokens ?? 4096,
          stream: true
        })
      });
      if (!response.ok) {
        const err = await response.text();
        throw new Error(`OpenAI API error (${response.status}): ${err}`);
      }
      const reader = response.body?.getReader();
      if (!reader)
        throw new Error("No response body");
      const decoder = new TextDecoder();
      let fullText = "";
      while (true) {
        const { done, value } = await reader.read();
        if (done)
          break;
        const chunk = decoder.decode(value, { stream: true });
        const lines = chunk.split("\n").filter((l) => l.startsWith("data: "));
        for (const line of lines) {
          const data = line.slice(6).trim();
          if (data === "[DONE]")
            continue;
          try {
            const parsed = JSON.parse(data);
            const token = parsed.choices?.[0]?.delta?.content || "";
            if (token) {
              fullText += token;
              callbacks.onToken(token);
            }
          } catch {
          }
        }
      }
      callbacks.onComplete(fullText);
    } catch (error) {
      callbacks.onError(error);
    }
  }
};

// src/providers/anthropic.ts
var AnthropicProvider = class {
  constructor(apiKey, model = "claude-sonnet-4-20250514") {
    this.name = "Anthropic";
    this.apiKey = apiKey;
    this.model = model;
  }
  getAvailableModels() {
    return [
      "claude-sonnet-4-20250514",
      "claude-haiku-4-5-20251001",
      "claude-opus-4-20250514"
    ];
  }
  async sendMessage(options, callbacks) {
    try {
      const systemMsg = options.messages.find((m) => m.role === "system");
      const conversationMsgs = options.messages.filter((m) => m.role !== "system");
      const body = {
        model: this.model,
        max_tokens: options.maxTokens ?? 4096,
        stream: true,
        messages: conversationMsgs.map((m) => ({
          role: m.role,
          content: m.content
        }))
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
          "anthropic-dangerous-direct-browser-access": "true"
        },
        body: JSON.stringify(body)
      });
      if (!response.ok) {
        const err = await response.text();
        throw new Error(`Anthropic API error (${response.status}): ${err}`);
      }
      const reader = response.body?.getReader();
      if (!reader)
        throw new Error("No response body");
      const decoder = new TextDecoder();
      let fullText = "";
      while (true) {
        const { done, value } = await reader.read();
        if (done)
          break;
        const chunk = decoder.decode(value, { stream: true });
        const lines = chunk.split("\n");
        for (const line of lines) {
          if (!line.startsWith("data: "))
            continue;
          const data = line.slice(6).trim();
          try {
            const parsed = JSON.parse(data);
            if (parsed.type === "content_block_delta" && parsed.delta?.text) {
              fullText += parsed.delta.text;
              callbacks.onToken(parsed.delta.text);
            }
          } catch {
          }
        }
      }
      callbacks.onComplete(fullText);
    } catch (error) {
      callbacks.onError(error);
    }
  }
};

// src/providers/gemini.ts
var GeminiProvider = class {
  constructor(apiKey, model = "gemini-2.0-flash") {
    this.name = "Google Gemini";
    this.apiKey = apiKey;
    this.model = model;
  }
  getAvailableModels() {
    return ["gemini-2.0-flash", "gemini-2.5-pro-preview-05-06", "gemini-2.5-flash-preview-04-17"];
  }
  async sendMessage(options, callbacks) {
    try {
      const systemMsg = options.messages.find((m) => m.role === "system");
      const conversationMsgs = options.messages.filter((m) => m.role !== "system");
      const contents = conversationMsgs.map((m) => ({
        role: m.role === "assistant" ? "model" : "user",
        parts: [{ text: m.content }]
      }));
      const body = {
        contents,
        generationConfig: {
          temperature: options.temperature ?? 0.7,
          maxOutputTokens: options.maxTokens ?? 4096
        }
      };
      if (systemMsg) {
        body.systemInstruction = { parts: [{ text: systemMsg.content }] };
      }
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${this.model}:streamGenerateContent?alt=sse&key=${this.apiKey}`;
      const response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body)
      });
      if (!response.ok) {
        const err = await response.text();
        throw new Error(`Gemini API error (${response.status}): ${err}`);
      }
      const reader = response.body?.getReader();
      if (!reader)
        throw new Error("No response body");
      const decoder = new TextDecoder();
      let fullText = "";
      while (true) {
        const { done, value } = await reader.read();
        if (done)
          break;
        const chunk = decoder.decode(value, { stream: true });
        const lines = chunk.split("\n");
        for (const line of lines) {
          if (!line.startsWith("data: "))
            continue;
          const data = line.slice(6).trim();
          try {
            const parsed = JSON.parse(data);
            const text = parsed.candidates?.[0]?.content?.parts?.[0]?.text || "";
            if (text) {
              fullText += text;
              callbacks.onToken(text);
            }
          } catch {
          }
        }
      }
      callbacks.onComplete(fullText);
    } catch (error) {
      callbacks.onError(error);
    }
  }
};

// src/providers/index.ts
function createProvider(provider, apiKey, model) {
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
function getDefaultModel(provider) {
  switch (provider) {
    case "openai":
      return "gpt-4o";
    case "anthropic":
      return "claude-sonnet-4-20250514";
    case "gemini":
      return "gemini-2.0-flash";
  }
}
function getAvailableModels(provider) {
  switch (provider) {
    case "openai":
      return ["gpt-4o", "gpt-4o-mini", "gpt-4-turbo", "gpt-3.5-turbo"];
    case "anthropic":
      return ["claude-sonnet-4-20250514", "claude-haiku-4-5-20251001", "claude-opus-4-20250514"];
    case "gemini":
      return ["gemini-2.0-flash", "gemini-2.5-pro-preview-05-06", "gemini-2.5-flash-preview-04-17"];
  }
}

// src/components/SettingsModal.tsx
var PROVIDER_LABELS = {
  openai: "OpenAI",
  anthropic: "Anthropic",
  gemini: "Google Gemini"
};
function SettingsModal({ settings, onSave, onClose }) {
  const [local, setLocal] = import_react3.default.useState({ ...settings });
  const update = (key, value) => {
    setLocal((prev) => {
      const next = { ...prev, [key]: value };
      if (key === "provider") {
        next.model = getDefaultModel(value);
      }
      return next;
    });
  };
  const currentApiKey = () => {
    switch (local.provider) {
      case "openai":
        return local.openaiKey;
      case "anthropic":
        return local.anthropicKey;
      case "gemini":
        return local.geminiKey;
    }
  };
  const setCurrentApiKey = (val) => {
    switch (local.provider) {
      case "openai":
        update("openaiKey", val);
        break;
      case "anthropic":
        update("anthropicKey", val);
        break;
      case "gemini":
        update("geminiKey", val);
        break;
    }
  };
  const handleSave = () => {
    onSave(local);
    onClose();
  };
  return import_react3.default.createElement(
    "div",
    { className: "rac-settings-overlay", onClick: onClose },
    import_react3.default.createElement(
      "div",
      { className: "rac-settings-modal", onClick: (e) => e.stopPropagation() },
      import_react3.default.createElement("h3", { className: "rac-settings-title" }, "AI Chat Settings"),
      // Provider select
      import_react3.default.createElement(
        "div",
        { className: "rac-settings-group" },
        import_react3.default.createElement("label", null, "Provider"),
        import_react3.default.createElement(
          "select",
          {
            className: "rac-select",
            value: local.provider,
            onChange: (e) => update("provider", e.target.value)
          },
          ...Object.entries(PROVIDER_LABELS).map(
            ([key, label]) => import_react3.default.createElement("option", { key, value: key }, label)
          )
        )
      ),
      // Model select
      import_react3.default.createElement(
        "div",
        { className: "rac-settings-group" },
        import_react3.default.createElement("label", null, "Model"),
        import_react3.default.createElement(
          "select",
          {
            className: "rac-select",
            value: local.model,
            onChange: (e) => update("model", e.target.value)
          },
          ...getAvailableModels(local.provider).map(
            (m) => import_react3.default.createElement("option", { key: m, value: m }, m)
          )
        )
      ),
      // API Key
      import_react3.default.createElement(
        "div",
        { className: "rac-settings-group" },
        import_react3.default.createElement("label", null, `${PROVIDER_LABELS[local.provider]} API Key`),
        import_react3.default.createElement("input", {
          className: "rac-input",
          type: "password",
          placeholder: "Enter your API key...",
          value: currentApiKey(),
          onChange: (e) => setCurrentApiKey(e.target.value)
        })
      ),
      // System prompt
      import_react3.default.createElement(
        "div",
        { className: "rac-settings-group" },
        import_react3.default.createElement("label", null, "System Prompt"),
        import_react3.default.createElement("textarea", {
          className: "rac-textarea rac-system-prompt",
          value: local.systemPrompt,
          onChange: (e) => update("systemPrompt", e.target.value),
          rows: 4,
          placeholder: "Custom instructions for the AI..."
        })
      ),
      // Buttons
      import_react3.default.createElement(
        "div",
        { className: "rac-settings-actions" },
        import_react3.default.createElement(
          "button",
          { className: "rac-btn rac-btn-secondary", onClick: onClose },
          "Cancel"
        ),
        import_react3.default.createElement(
          "button",
          { className: "rac-btn rac-btn-primary", onClick: handleSave },
          "Save"
        )
      )
    )
  );
}

// src/utils/roam-api.ts
function getCurrentPageUid() {
  return window.roamAlphaAPI?.ui?.mainWindow?.getOpenPageOrBlockUid() || null;
}
function getPageTitleByUid(uid) {
  const result = window.roamAlphaAPI.q(
    `[:find ?title :where [?e :block/uid "${uid}"] [?e :node/title ?title]]`
  );
  return result?.[0]?.[0] || null;
}
function getBlockStringByUid(uid) {
  const result = window.roamAlphaAPI.q(
    `[:find ?s :where [?e :block/uid "${uid}"] [?e :block/string ?s]]`
  );
  return result?.[0]?.[0] || null;
}
function getBlockChildren(uid) {
  const result = window.roamAlphaAPI.q(
    `[:find ?child-uid ?child-str ?child-order
      :where
      [?parent :block/uid "${uid}"]
      [?parent :block/children ?child]
      [?child :block/uid ?child-uid]
      [?child :block/string ?child-str]
      [?child :block/order ?child-order]]`
  );
  return (result || []).map((r) => ({ uid: r[0], string: r[1], order: r[2] })).sort((a, b) => a.order - b.order);
}
function getFullPageContent(uid, maxDepth = 5) {
  const title = getPageTitleByUid(uid);
  const blockStr = getBlockStringByUid(uid);
  const lines = [];
  if (title) {
    lines.push(`# ${title}`);
  } else if (blockStr) {
    lines.push(blockStr);
  }
  function addChildren(parentUid, depth, indent) {
    if (depth > maxDepth)
      return;
    const children = getBlockChildren(parentUid);
    for (const child of children) {
      const prefix = "  ".repeat(indent);
      lines.push(`${prefix}- ${child.string}`);
      addChildren(child.uid, depth + 1, indent + 1);
    }
  }
  addChildren(uid, 0, 0);
  return lines.join("\n");
}

// src/components/ChatSidebar.tsx
var STORAGE_KEY = "roam-ai-chat-settings";
function loadSettings() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored)
      return JSON.parse(stored);
  } catch {
  }
  return {
    provider: "openai",
    model: "gpt-4o",
    openaiKey: "",
    anthropicKey: "",
    geminiKey: "",
    systemPrompt: "You are a helpful AI assistant integrated into Roam Research. Help the user with their notes, research, and thinking. When given page context, reference specific blocks and ideas. Format responses using markdown."
  };
}
function saveSettings(settings) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
}
function getApiKey(settings) {
  switch (settings.provider) {
    case "openai":
      return settings.openaiKey;
    case "anthropic":
      return settings.anthropicKey;
    case "gemini":
      return settings.geminiKey;
  }
}
function ChatSidebar() {
  const [messages, setMessages] = import_react4.default.useState([]);
  const [isStreaming, setIsStreaming] = import_react4.default.useState(false);
  const [showSettings, setShowSettings] = import_react4.default.useState(false);
  const [settings, setSettings] = import_react4.default.useState(loadSettings);
  const [contextIncluded, setContextIncluded] = import_react4.default.useState(false);
  const [pageContext, setPageContext] = import_react4.default.useState(null);
  const [error, setError] = import_react4.default.useState(null);
  const messagesEndRef = import_react4.default.useRef(null);
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };
  import_react4.default.useEffect(() => {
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
  const handleSaveSettings = (newSettings) => {
    setSettings(newSettings);
    saveSettings(newSettings);
  };
  const handleSend = async (text) => {
    const apiKey = getApiKey(settings);
    if (!apiKey) {
      setShowSettings(true);
      setError("Please set your API key in settings first.");
      return;
    }
    setError(null);
    const userMessage = {
      id: Date.now().toString(),
      role: "user",
      content: text,
      timestamp: Date.now()
    };
    const assistantMessage = {
      id: (Date.now() + 1).toString(),
      role: "assistant",
      content: "",
      timestamp: Date.now(),
      isStreaming: true
    };
    setMessages((prev) => [...prev, userMessage, assistantMessage]);
    setIsStreaming(true);
    const aiMessages = [];
    let systemContent = settings.systemPrompt;
    if (contextIncluded && pageContext) {
      systemContent += `

--- CURRENT PAGE CONTEXT ---
${pageContext}
--- END PAGE CONTEXT ---`;
    }
    aiMessages.push({ role: "system", content: systemContent });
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
                  content: last.content + token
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
                return updated.slice(0, -1);
              }
              if (last.role === "assistant") {
                updated[updated.length - 1] = { ...last, isStreaming: false };
              }
              return updated;
            });
            setIsStreaming(false);
          }
        }
      );
    } catch (err) {
      setError(err.message);
      setIsStreaming(false);
    }
  };
  const handleClear = () => {
    setMessages([]);
    setError(null);
  };
  const currentPageTitle = import_react4.default.useMemo(() => {
    const uid = getCurrentPageUid();
    return uid ? getPageTitleByUid(uid) : null;
  }, [contextIncluded]);
  return import_react4.default.createElement(
    "div",
    { className: "rac-sidebar" },
    // Header
    import_react4.default.createElement(
      "div",
      { className: "rac-header" },
      import_react4.default.createElement(
        "div",
        { className: "rac-header-left" },
        import_react4.default.createElement(
          "svg",
          { width: 18, height: 18, viewBox: "0 0 24 24", fill: "currentColor", className: "rac-logo" },
          import_react4.default.createElement("path", {
            d: "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"
          })
        ),
        import_react4.default.createElement("span", { className: "rac-header-title" }, "AI Chat")
      ),
      import_react4.default.createElement(
        "div",
        { className: "rac-header-right" },
        import_react4.default.createElement(
          "button",
          {
            className: "rac-icon-btn",
            onClick: handleClear,
            title: "Clear conversation"
          },
          import_react4.default.createElement(
            "svg",
            { width: 16, height: 16, viewBox: "0 0 24 24", fill: "currentColor" },
            import_react4.default.createElement("path", {
              d: "M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"
            })
          )
        ),
        import_react4.default.createElement(
          "button",
          {
            className: "rac-icon-btn",
            onClick: () => setShowSettings(true),
            title: "Settings"
          },
          import_react4.default.createElement(
            "svg",
            { width: 16, height: 16, viewBox: "0 0 24 24", fill: "currentColor" },
            import_react4.default.createElement("path", {
              d: "M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58c.18-.14.23-.41.12-.61l-1.92-3.32c-.12-.22-.37-.29-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54c-.04-.24-.24-.41-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96c-.22-.08-.47 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.05.3-.07.62-.07.94s.02.64.07.94l-2.03 1.58c-.18.14-.23.41-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6 3.6z"
            })
          )
        )
      )
    ),
    // Context badge
    contextIncluded && currentPageTitle ? import_react4.default.createElement(
      "div",
      { className: "rac-context-badge" },
      import_react4.default.createElement(
        "svg",
        { width: 12, height: 12, viewBox: "0 0 16 16", fill: "currentColor" },
        import_react4.default.createElement("path", {
          d: "M4 0h8a2 2 0 012 2v12a2 2 0 01-2 2H4a2 2 0 01-2-2V2a2 2 0 012-2z"
        })
      ),
      ` Context: ${currentPageTitle}`,
      import_react4.default.createElement(
        "button",
        {
          className: "rac-context-remove",
          onClick: () => {
            setContextIncluded(false);
            setPageContext(null);
          }
        },
        "\xD7"
      )
    ) : null,
    // Error banner
    error ? import_react4.default.createElement(
      "div",
      { className: "rac-error" },
      error,
      import_react4.default.createElement(
        "button",
        { className: "rac-error-close", onClick: () => setError(null) },
        "\xD7"
      )
    ) : null,
    // Messages area
    import_react4.default.createElement(
      "div",
      { className: "rac-messages" },
      messages.length === 0 ? import_react4.default.createElement(
        "div",
        { className: "rac-empty" },
        import_react4.default.createElement(
          "div",
          { className: "rac-empty-icon" },
          import_react4.default.createElement(
            "svg",
            { width: 48, height: 48, viewBox: "0 0 24 24", fill: "currentColor", opacity: 0.3 },
            import_react4.default.createElement("path", {
              d: "M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H6l-2 2V4h16v12z"
            })
          )
        ),
        import_react4.default.createElement("p", { className: "rac-empty-title" }, "Start a conversation"),
        import_react4.default.createElement(
          "p",
          { className: "rac-empty-subtitle" },
          "Ask questions about your notes, brainstorm ideas, or get help writing."
        ),
        import_react4.default.createElement(
          "p",
          { className: "rac-empty-hint" },
          'Tip: Click "Add page context" to include the current page in your conversation.'
        )
      ) : messages.map(
        (msg) => import_react4.default.createElement(ChatMessageComponent, { key: msg.id, message: msg })
      ),
      import_react4.default.createElement("div", { ref: messagesEndRef })
    ),
    // Input
    import_react4.default.createElement(ChatInput, {
      onSend: handleSend,
      disabled: isStreaming,
      onIncludeContext: handleIncludeContext,
      contextIncluded
    }),
    // Settings modal
    showSettings ? import_react4.default.createElement(SettingsModal, {
      settings,
      onSave: handleSaveSettings,
      onClose: () => setShowSettings(false)
    }) : null
  );
}

// src/styles.css
var styles_default = `/* Roam AI Chat Sidebar Styles */

.rac-sidebar {
  display: flex;
  flex-direction: column;
  height: 100%;
  background: #fff;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  font-size: 14px;
  color: #1a1a1a;
  overflow: hidden;
}

/* Header */
.rac-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 16px;
  border-bottom: 1px solid #e8e8e8;
  background: #fafafa;
  flex-shrink: 0;
}

.rac-header-left {
  display: flex;
  align-items: center;
  gap: 8px;
}

.rac-logo {
  color: #137cbd;
}

.rac-header-title {
  font-weight: 600;
  font-size: 15px;
  color: #1a1a1a;
}

.rac-header-right {
  display: flex;
  gap: 4px;
}

.rac-icon-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 30px;
  height: 30px;
  border: none;
  background: transparent;
  border-radius: 6px;
  cursor: pointer;
  color: #666;
  transition: all 0.15s ease;
}

.rac-icon-btn:hover {
  background: #e8e8e8;
  color: #333;
}

/* Context badge */
.rac-context-badge {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  margin: 8px 12px 0;
  background: #e8f4fd;
  border: 1px solid #b3d9f2;
  border-radius: 6px;
  font-size: 12px;
  color: #0d5a8e;
  flex-shrink: 0;
}

.rac-context-remove {
  margin-left: auto;
  border: none;
  background: none;
  cursor: pointer;
  color: #0d5a8e;
  font-size: 16px;
  line-height: 1;
  padding: 0 2px;
}

.rac-context-remove:hover {
  color: #d32f2f;
}

/* Error banner */
.rac-error {
  display: flex;
  align-items: center;
  padding: 8px 12px;
  margin: 8px 12px 0;
  background: #fdecea;
  border: 1px solid #f5c6cb;
  border-radius: 6px;
  font-size: 12px;
  color: #c62828;
  flex-shrink: 0;
}

.rac-error-close {
  margin-left: auto;
  border: none;
  background: none;
  cursor: pointer;
  color: #c62828;
  font-size: 16px;
  line-height: 1;
  padding: 0 2px;
}

/* Messages area */
.rac-messages {
  flex: 1;
  overflow-y: auto;
  padding: 12px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

/* Empty state */
.rac-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 40px 20px;
  flex: 1;
}

.rac-empty-icon {
  margin-bottom: 16px;
}

.rac-empty-title {
  font-size: 16px;
  font-weight: 600;
  color: #333;
  margin: 0 0 8px;
}

.rac-empty-subtitle {
  font-size: 13px;
  color: #888;
  margin: 0 0 16px;
  line-height: 1.4;
}

.rac-empty-hint {
  font-size: 12px;
  color: #aaa;
  margin: 0;
  font-style: italic;
}

/* Message bubbles */
.rac-message {
  display: flex;
  flex-direction: column;
  max-width: 95%;
}

.rac-message-user {
  align-self: flex-end;
}

.rac-message-assistant {
  align-self: flex-start;
}

.rac-message-header {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 4px;
}

.rac-message-role {
  font-size: 11px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  color: #888;
}

.rac-message-content {
  padding: 10px 14px;
  border-radius: 12px;
  line-height: 1.5;
  word-wrap: break-word;
  overflow-wrap: break-word;
}

.rac-message-user .rac-message-content {
  background: #137cbd;
  color: #fff;
  border-bottom-right-radius: 4px;
}

.rac-message-assistant .rac-message-content {
  background: #f0f0f0;
  color: #1a1a1a;
  border-bottom-left-radius: 4px;
}

.rac-message-assistant .rac-message-content strong {
  font-weight: 600;
}

/* Inline code */
.rac-inline-code {
  background: rgba(0, 0, 0, 0.08);
  padding: 2px 5px;
  border-radius: 3px;
  font-family: "SF Mono", "Fira Code", "Consolas", monospace;
  font-size: 12px;
}

.rac-message-user .rac-inline-code {
  background: rgba(255, 255, 255, 0.2);
}

/* Code blocks */
.rac-code-block {
  background: #1e1e1e;
  color: #d4d4d4;
  padding: 12px;
  border-radius: 8px;
  margin: 8px 0;
  overflow-x: auto;
  font-family: "SF Mono", "Fira Code", "Consolas", monospace;
  font-size: 12px;
  line-height: 1.4;
}

.rac-code-block code {
  background: none;
  padding: 0;
}

/* Typing indicator */
.rac-typing-indicator {
  display: inline-block;
  color: #888;
  font-size: 16px;
  animation: rac-blink 1.2s infinite;
  margin-top: 4px;
}

@keyframes rac-blink {
  0%, 20% { opacity: 0.2; }
  50% { opacity: 1; }
  80%, 100% { opacity: 0.2; }
}

/* Input area */
.rac-input-container {
  border-top: 1px solid #e8e8e8;
  padding: 8px 12px 12px;
  background: #fafafa;
  flex-shrink: 0;
}

.rac-input-toolbar {
  display: flex;
  align-items: center;
  margin-bottom: 8px;
}

.rac-context-btn {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 4px 10px;
  border: 1px solid #d0d0d0;
  background: #fff;
  border-radius: 14px;
  cursor: pointer;
  font-size: 12px;
  color: #666;
  transition: all 0.15s ease;
}

.rac-context-btn:hover {
  border-color: #137cbd;
  color: #137cbd;
}

.rac-context-btn.rac-context-active {
  background: #e8f4fd;
  border-color: #137cbd;
  color: #0d5a8e;
}

.rac-input-row {
  display: flex;
  gap: 8px;
  align-items: flex-end;
}

.rac-textarea {
  flex: 1;
  resize: none;
  border: 1px solid #d0d0d0;
  border-radius: 10px;
  padding: 8px 12px;
  font-size: 14px;
  font-family: inherit;
  line-height: 1.4;
  outline: none;
  transition: border-color 0.15s ease;
  max-height: 150px;
  background: #fff;
}

.rac-textarea:focus {
  border-color: #137cbd;
  box-shadow: 0 0 0 2px rgba(19, 124, 189, 0.15);
}

.rac-textarea:disabled {
  opacity: 0.6;
  background: #f5f5f5;
}

.rac-send-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border: none;
  background: #137cbd;
  color: #fff;
  border-radius: 50%;
  cursor: pointer;
  transition: all 0.15s ease;
  flex-shrink: 0;
}

.rac-send-btn:hover:not(:disabled) {
  background: #0d5a8e;
}

.rac-send-btn:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

/* Settings modal */
.rac-settings-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 10000;
}

.rac-settings-modal {
  background: #fff;
  border-radius: 12px;
  padding: 24px;
  width: 420px;
  max-width: 90vw;
  max-height: 80vh;
  overflow-y: auto;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
}

.rac-settings-title {
  margin: 0 0 20px;
  font-size: 18px;
  font-weight: 600;
  color: #1a1a1a;
}

.rac-settings-group {
  margin-bottom: 16px;
}

.rac-settings-group label {
  display: block;
  font-size: 13px;
  font-weight: 500;
  color: #555;
  margin-bottom: 6px;
}

.rac-select,
.rac-input {
  width: 100%;
  padding: 8px 12px;
  border: 1px solid #d0d0d0;
  border-radius: 8px;
  font-size: 14px;
  font-family: inherit;
  outline: none;
  background: #fff;
  box-sizing: border-box;
}

.rac-select:focus,
.rac-input:focus {
  border-color: #137cbd;
  box-shadow: 0 0 0 2px rgba(19, 124, 189, 0.15);
}

.rac-system-prompt {
  min-height: 80px;
}

.rac-settings-actions {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  margin-top: 20px;
}

.rac-btn {
  padding: 8px 20px;
  border-radius: 8px;
  border: none;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.15s ease;
}

.rac-btn-primary {
  background: #137cbd;
  color: #fff;
}

.rac-btn-primary:hover {
  background: #0d5a8e;
}

.rac-btn-secondary {
  background: #e8e8e8;
  color: #333;
}

.rac-btn-secondary:hover {
  background: #d0d0d0;
}

/* Sidebar toggle button (injected into Roam topbar) */
.rac-topbar-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border: none;
  background: transparent;
  border-radius: 4px;
  cursor: pointer;
  color: #5c7080;
  margin: 0 2px;
}

.rac-topbar-btn:hover {
  background: rgba(0, 0, 0, 0.08);
  color: #137cbd;
}

.rac-topbar-btn.rac-active {
  color: #137cbd;
  background: rgba(19, 124, 189, 0.1);
}

/* Right sidebar panel container */
.rac-panel-container {
  display: flex;
  flex-direction: column;
  height: 100%;
  width: 100%;
  position: relative;
}

/* Scrollbar styling */
.rac-messages::-webkit-scrollbar {
  width: 6px;
}

.rac-messages::-webkit-scrollbar-track {
  background: transparent;
}

.rac-messages::-webkit-scrollbar-thumb {
  background: #d0d0d0;
  border-radius: 3px;
}

.rac-messages::-webkit-scrollbar-thumb:hover {
  background: #aaa;
}

/* Dark theme support (matches Roam's dark mode) */
.bp3-dark .rac-sidebar,
[data-theme="dark"] .rac-sidebar {
  background: #1e1e1e;
  color: #e0e0e0;
}

.bp3-dark .rac-header,
[data-theme="dark"] .rac-header {
  background: #252525;
  border-bottom-color: #333;
}

.bp3-dark .rac-header-title,
[data-theme="dark"] .rac-header-title {
  color: #e0e0e0;
}

.bp3-dark .rac-icon-btn,
[data-theme="dark"] .rac-icon-btn {
  color: #aaa;
}

.bp3-dark .rac-icon-btn:hover,
[data-theme="dark"] .rac-icon-btn:hover {
  background: #333;
  color: #e0e0e0;
}

.bp3-dark .rac-message-assistant .rac-message-content,
[data-theme="dark"] .rac-message-assistant .rac-message-content {
  background: #2a2a2a;
  color: #e0e0e0;
}

.bp3-dark .rac-input-container,
[data-theme="dark"] .rac-input-container {
  background: #252525;
  border-top-color: #333;
}

.bp3-dark .rac-textarea,
[data-theme="dark"] .rac-textarea {
  background: #1e1e1e;
  border-color: #444;
  color: #e0e0e0;
}

.bp3-dark .rac-settings-modal,
[data-theme="dark"] .rac-settings-modal {
  background: #2a2a2a;
  color: #e0e0e0;
}

.bp3-dark .rac-settings-title,
[data-theme="dark"] .rac-settings-title {
  color: #e0e0e0;
}

.bp3-dark .rac-select,
.bp3-dark .rac-input,
[data-theme="dark"] .rac-select,
[data-theme="dark"] .rac-input {
  background: #1e1e1e;
  border-color: #444;
  color: #e0e0e0;
}

.bp3-dark .rac-context-btn,
[data-theme="dark"] .rac-context-btn {
  background: #2a2a2a;
  border-color: #444;
  color: #aaa;
}

.bp3-dark .rac-error,
[data-theme="dark"] .rac-error {
  background: #3d1f1f;
  border-color: #5c2f2f;
  color: #ff6b6b;
}
`;

// src/index.tsx
var React5 = window.React;
var ReactDOM = window.ReactDOM;
var PANEL_ID = "roam-ai-chat-panel";
var STYLE_ID = "roam-ai-chat-styles";
var TOPBAR_BTN_ID = "roam-ai-chat-topbar-btn";
var panelVisible = false;
var panelContainer = null;
var cleanupFns = [];
function injectStyles() {
  if (document.getElementById(STYLE_ID))
    return;
  const style = document.createElement("style");
  style.id = STYLE_ID;
  style.textContent = styles_default;
  document.head.appendChild(style);
  cleanupFns.push(() => style.remove());
}
function createSidebarPanel() {
  panelContainer = document.createElement("div");
  panelContainer.id = PANEL_ID;
  panelContainer.style.cssText = `
    position: fixed;
    top: 45px;
    right: 0;
    width: 380px;
    height: calc(100vh - 45px);
    z-index: 1000;
    box-shadow: -2px 0 12px rgba(0,0,0,0.1);
    border-left: 1px solid #e0e0e0;
    display: none;
    background: #fff;
  `;
  document.body.appendChild(panelContainer);
  ReactDOM.render(
    React5.createElement(ChatSidebar),
    panelContainer
  );
  cleanupFns.push(() => {
    if (panelContainer) {
      ReactDOM.unmountComponentAtNode(panelContainer);
      panelContainer.remove();
      panelContainer = null;
    }
  });
}
function togglePanel() {
  if (!panelContainer)
    return;
  panelVisible = !panelVisible;
  panelContainer.style.display = panelVisible ? "block" : "none";
  const btn = document.getElementById(TOPBAR_BTN_ID);
  if (btn) {
    btn.classList.toggle("rac-active", panelVisible);
  }
  const mainContent = document.querySelector(".roam-body-main");
  if (mainContent) {
    mainContent.style.marginRight = panelVisible ? "380px" : "0";
    mainContent.style.transition = "margin-right 0.2s ease";
  }
}
function addTopbarButton() {
  const tryInsert = () => {
    const topbar = document.querySelector(".rm-topbar") || document.querySelector(".roam-topbar");
    if (!topbar) {
      setTimeout(tryInsert, 500);
      return;
    }
    const btn = document.createElement("button");
    btn.id = TOPBAR_BTN_ID;
    btn.className = "rac-topbar-btn bp3-button bp3-minimal";
    btn.title = "Toggle AI Chat";
    btn.innerHTML = `
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H6l-2 2V4h16v12z"/>
        <circle cx="8" cy="10" r="1.2"/>
        <circle cx="12" cy="10" r="1.2"/>
        <circle cx="16" cy="10" r="1.2"/>
      </svg>
    `;
    btn.addEventListener("click", togglePanel);
    const flexSpacer = topbar.querySelector(".rm-topbar .flex-h-box") || topbar.lastElementChild;
    if (flexSpacer) {
      topbar.insertBefore(btn, flexSpacer);
    } else {
      topbar.appendChild(btn);
    }
    cleanupFns.push(() => btn.remove());
  };
  tryInsert();
}
function onload({ extensionAPI }) {
  injectStyles();
  createSidebarPanel();
  addTopbarButton();
  extensionAPI.ui.commandPalette.addCommand({
    label: "Toggle AI Chat Sidebar",
    callback: togglePanel
  });
  cleanupFns.push(() => {
    extensionAPI.ui.commandPalette.removeCommand({
      label: "Toggle AI Chat Sidebar"
    });
  });
  extensionAPI.settings.panel.create({
    tabTitle: "AI Chat",
    settings: [
      {
        id: "ai-provider",
        name: "AI Provider",
        description: "Select your preferred AI provider",
        action: { type: "select", items: ["openai", "anthropic", "gemini"] }
      },
      {
        id: "api-key-info",
        name: "API Keys",
        description: "Configure API keys via the chat sidebar settings (gear icon)",
        action: { type: "input", placeholder: "Use sidebar settings panel \u2192" }
      }
    ]
  });
  console.log("[Roam AI Chat] Extension loaded successfully");
}
function onunload() {
  for (const fn of cleanupFns) {
    try {
      fn();
    } catch (e) {
      console.error("[Roam AI Chat] Cleanup error:", e);
    }
  }
  cleanupFns = [];
  panelVisible = false;
  const mainContent = document.querySelector(".roam-body-main");
  if (mainContent) {
    mainContent.style.marginRight = "0";
  }
  console.log("[Roam AI Chat] Extension unloaded");
}
var src_default = { onload, onunload };
export {
  src_default as default
};
