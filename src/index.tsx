import { ChatSidebar } from "./components/ChatSidebar";
import type { RoamExtensionAPI } from "./types";
import cssText from "./styles.css";

// We use the React/ReactDOM that Roam provides globally
const React = (window as any).React;
const ReactDOM = (window as any).ReactDOM;

const PANEL_ID = "roam-ai-chat-panel";
const STYLE_ID = "roam-ai-chat-styles";
const TOPBAR_BTN_ID = "roam-ai-chat-topbar-btn";

let panelVisible = false;
let panelContainer: HTMLDivElement | null = null;
let cleanupFns: Array<() => void> = [];

function injectStyles() {
  if (document.getElementById(STYLE_ID)) return;
  const style = document.createElement("style");
  style.id = STYLE_ID;
  style.textContent = cssText;
  document.head.appendChild(style);
  cleanupFns.push(() => style.remove());
}

function createSidebarPanel() {
  // Create a fixed sidebar panel on the right side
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
    React.createElement(ChatSidebar),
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
  if (!panelContainer) return;
  panelVisible = !panelVisible;
  panelContainer.style.display = panelVisible ? "block" : "none";

  // Update topbar button active state
  const btn = document.getElementById(TOPBAR_BTN_ID);
  if (btn) {
    btn.classList.toggle("rac-active", panelVisible);
  }

  // Shift Roam's main content when panel is open
  const mainContent = document.querySelector(".roam-body-main") as HTMLElement;
  if (mainContent) {
    mainContent.style.marginRight = panelVisible ? "380px" : "0";
    mainContent.style.transition = "margin-right 0.2s ease";
  }
}

function addTopbarButton() {
  // Wait for Roam's topbar to be available
  const tryInsert = () => {
    const topbar =
      document.querySelector(".rm-topbar") ||
      document.querySelector(".roam-topbar");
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

    // Find the right-side controls area and insert before it
    const flexSpacer = topbar.querySelector(".rm-topbar .flex-h-box") ||
                       topbar.lastElementChild;
    if (flexSpacer) {
      topbar.insertBefore(btn, flexSpacer);
    } else {
      topbar.appendChild(btn);
    }

    cleanupFns.push(() => btn.remove());
  };

  tryInsert();
}

function onload({ extensionAPI }: { extensionAPI: RoamExtensionAPI }) {
  // Inject CSS
  injectStyles();

  // Create the sidebar panel
  createSidebarPanel();

  // Add topbar button
  addTopbarButton();

  // Register command palette command
  extensionAPI.ui.commandPalette.addCommand({
    label: "Toggle AI Chat Sidebar",
    callback: togglePanel,
  });
  cleanupFns.push(() => {
    extensionAPI.ui.commandPalette.removeCommand({
      label: "Toggle AI Chat Sidebar",
    });
  });

  // Register settings
  extensionAPI.settings.panel.create({
    tabTitle: "AI Chat",
    settings: [
      {
        id: "ai-provider",
        name: "AI Provider",
        description: "Select your preferred AI provider",
        action: { type: "select", items: ["openai", "anthropic", "gemini"] },
      },
      {
        id: "api-key-info",
        name: "API Keys",
        description: "Configure API keys via the chat sidebar settings (gear icon)",
        action: { type: "input", placeholder: "Use sidebar settings panel →" },
      },
    ],
  });

  console.log("[Roam AI Chat] Extension loaded successfully");
}

function onunload() {
  // Clean up all registered handlers and DOM elements
  for (const fn of cleanupFns) {
    try { fn(); } catch (e) { console.error("[Roam AI Chat] Cleanup error:", e); }
  }
  cleanupFns = [];
  panelVisible = false;

  // Restore main content margin
  const mainContent = document.querySelector(".roam-body-main") as HTMLElement;
  if (mainContent) {
    mainContent.style.marginRight = "0";
  }

  console.log("[Roam AI Chat] Extension unloaded");
}

export default { onload, onunload };
