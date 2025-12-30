import type { AgentSession, Theme } from "../../react-grab/src/types";
import type { ToolbarState } from "../../react-grab/src/components/toolbar/state";

export const isDemoMode = (): boolean => {
  if (typeof window === "undefined") return false;
  return window.location.search.includes("demo=true");
};

export const MOCK_SESSIONS: AgentSession[] = [
  {
    id: "session-demo-1",
    context: {
      content: ['<button class="submit-btn">Submit Form</button>'],
      prompt: "Make this button blue with rounded corners",
      options: {},
    },
    lastStatus: "Successfully applied style changes",
    isStreaming: false,
    createdAt: Date.now() - 300000,
    lastUpdatedAt: Date.now() - 295000,
    position: { x: 120, y: 100 },
    selectionBounds: [
      {
        x: 50,
        y: 50,
        width: 120,
        height: 40,
        borderRadius: "4px",
        transform: "translate(0, 0)",
      },
    ],
    tagName: "button",
    componentName: "SubmitButton",
  },
  {
    id: "session-demo-2",
    context: {
      content: [
        '<div class="card"><h2>Product Title</h2><p>Product description goes here</p></div>',
      ],
      prompt: "Add a subtle shadow and increase spacing",
      options: {},
    },
    lastStatus: "Changes applied successfully",
    isStreaming: false,
    createdAt: Date.now() - 180000,
    lastUpdatedAt: Date.now() - 175000,
    position: { x: 300, y: 200 },
    selectionBounds: [
      {
        x: 200,
        y: 150,
        width: 280,
        height: 160,
        borderRadius: "8px",
        transform: "translate(0, 0)",
      },
    ],
    tagName: "div",
    componentName: "ProductCard",
  },
  {
    id: "session-demo-3",
    context: {
      content: ['<nav><a href="/">Home</a><a href="/about">About</a></nav>'],
      prompt: "Make navigation responsive and add hover effects",
      options: {},
      sessionId: "session-demo-2",
    },
    lastStatus: "Streaming updates…",
    isStreaming: true,
    createdAt: Date.now() - 30000,
    lastUpdatedAt: Date.now() - 1000,
    position: { x: 150, y: 50 },
    selectionBounds: [
      {
        x: 20,
        y: 20,
        width: 400,
        height: 50,
        borderRadius: "0",
        transform: "translate(0, 0)",
      },
    ],
    tagName: "nav",
  },
  {
    id: "session-demo-4",
    context: {
      content: ['<input type="email" placeholder="Enter your email…" />'],
      prompt: "Style this input with focus states",
      options: {},
    },
    lastStatus: "Failed to apply changes",
    isStreaming: false,
    createdAt: Date.now() - 90000,
    lastUpdatedAt: Date.now() - 85000,
    position: { x: 250, y: 300 },
    selectionBounds: [
      {
        x: 100,
        y: 250,
        width: 300,
        height: 45,
        borderRadius: "4px",
        transform: "translate(0, 0)",
      },
    ],
    tagName: "input",
    error: "Unable to parse CSS syntax",
  },
];

export const MOCK_TOOLBAR_STATES: Record<string, ToolbarState> = {
  bottom: {
    edge: "bottom",
    ratio: 0.5,
    collapsed: false,
  },
  top: {
    edge: "top",
    ratio: 0.3,
    collapsed: false,
  },
  left: {
    edge: "left",
    ratio: 0.4,
    collapsed: true,
  },
  right: {
    edge: "right",
    ratio: 0.6,
    collapsed: false,
  },
};

export const MOCK_THEMES: Record<string, Theme> = {
  default: {
    enabled: true,
    hue: 0,
    selectionBox: { enabled: true },
    dragBox: { enabled: true },
    grabbedBoxes: { enabled: true },
    elementLabel: { enabled: true },
    crosshair: { enabled: true },
    toolbar: { enabled: true },
  },
  blue: {
    enabled: true,
    hue: 200,
    selectionBox: { enabled: true },
    dragBox: { enabled: true },
    grabbedBoxes: { enabled: true },
    elementLabel: { enabled: true },
    crosshair: { enabled: true },
    toolbar: { enabled: true },
  },
  purple: {
    enabled: true,
    hue: 280,
    selectionBox: { enabled: true },
    dragBox: { enabled: true },
    grabbedBoxes: { enabled: true },
    elementLabel: { enabled: true },
    crosshair: { enabled: true },
    toolbar: { enabled: true },
  },
  green: {
    enabled: true,
    hue: 140,
    selectionBox: { enabled: true },
    dragBox: { enabled: true },
    grabbedBoxes: { enabled: true },
    elementLabel: { enabled: true },
    crosshair: { enabled: true },
    toolbar: { enabled: true },
  },
  minimal: {
    enabled: true,
    hue: 0,
    selectionBox: { enabled: true },
    dragBox: { enabled: false },
    grabbedBoxes: { enabled: false },
    elementLabel: { enabled: true },
    crosshair: { enabled: false },
    toolbar: { enabled: true },
  },
};

export const getMockSessions = (): AgentSession[] => {
  return isDemoMode() ? MOCK_SESSIONS : [];
};

export const getMockToolbarState = (
  key: string = "bottom",
): ToolbarState | null => {
  if (!isDemoMode()) return null;
  return MOCK_TOOLBAR_STATES[key] || MOCK_TOOLBAR_STATES.bottom;
};

export const getMockTheme = (key: string = "default"): Theme | null => {
  if (!isDemoMode()) return null;
  return MOCK_THEMES[key] || MOCK_THEMES.default;
};

export const initializeDemoMode = (): {
  sessions: AgentSession[];
  toolbarState: ToolbarState;
  theme: Theme;
} | null => {
  if (!isDemoMode()) return null;

  return {
    sessions: MOCK_SESSIONS,
    toolbarState: MOCK_TOOLBAR_STATES.bottom,
    theme: MOCK_THEMES.default,
  };
};
