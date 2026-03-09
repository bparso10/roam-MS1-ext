// Roam Research API type definitions

export interface RoamBlock {
  uid: string;
  string: string;
  order: number;
  children?: RoamBlock[];
  "create-time"?: number;
  "edit-time"?: number;
  refs?: { uid: string }[];
  parents?: { uid: string; string: string }[];
}

export interface RoamPage {
  uid: string;
  title: string;
  children?: RoamBlock[];
  "create-time"?: number;
  "edit-time"?: number;
}

export interface RoamExtensionAPI {
  settings: {
    get: (key: string) => any;
    set: (key: string, value: any) => void;
    getAll: () => Record<string, any>;
    panel: {
      create: (config: SettingsPanelConfig) => void;
    };
  };
  ui: {
    commandPalette: {
      addCommand: (cmd: { label: string; callback: () => void }) => void;
      removeCommand: (cmd: { label: string }) => void;
    };
  };
}

export interface SettingsPanelConfig {
  tabTitle: string;
  settings: SettingItem[];
}

export interface SettingItem {
  id: string;
  name: string;
  description?: string;
  action: SettingAction;
}

export type SettingAction =
  | { type: "input"; placeholder?: string }
  | { type: "select"; items: string[] }
  | { type: "switch" };

// Chat types
export interface ChatMessage {
  id: string;
  role: "user" | "assistant" | "system";
  content: string;
  timestamp: number;
  isStreaming?: boolean;
}

export interface ChatConversation {
  id: string;
  title: string;
  messages: ChatMessage[];
  createdAt: number;
}

export type AIProvider = "openai" | "anthropic" | "gemini";

export interface AIProviderConfig {
  provider: AIProvider;
  apiKey: string;
  model: string;
}

// Window augmentation for Roam globals
declare global {
  interface Window {
    roamAlphaAPI: {
      q: (query: string, ...params: any[]) => any[][];
      pull: (pattern: string, id: number | string) => any;
      data: {
        fast: {
          q: (query: string, ...params: any[]) => any[][];
        };
      };
      util: {
        generateUID: () => string;
      };
      createBlock: (args: {
        location: { "parent-uid": string; order: number | "last" };
        block: { string: string; uid?: string };
      }) => Promise<void>;
      updateBlock: (args: {
        block: { uid: string; string: string };
      }) => Promise<void>;
      ui: {
        mainWindow: {
          getOpenPageOrBlockUid: () => string | null;
        };
        rightSidebar: {
          getWindows: () => any[];
          open: () => void;
          addWindow: (args: { window: { type: string; "block-uid": string } }) => void;
        };
        getFocusedBlock: () => { "block-uid": string } | null;
      };
    };
  }
}
