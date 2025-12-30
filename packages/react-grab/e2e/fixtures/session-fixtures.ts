import type { AgentSession } from "../../src/types";

export const TEST_SESSION_BASIC: AgentSession = {
  id: "test-session-basic",
  context: {
    content: ["<button>Click Me</button>"],
    prompt: "Style this button",
    options: {},
  },
  lastStatus: "Completed",
  isStreaming: false,
  createdAt: Date.now() - 10000,
  lastUpdatedAt: Date.now() - 9000,
  position: { x: 100, y: 100 },
  selectionBounds: [
    {
      x: 50,
      y: 50,
      width: 100,
      height: 40,
      borderRadius: "4px",
      transform: "translate(0, 0)",
    },
  ],
  tagName: "button",
};

export const TEST_SESSION_STREAMING: AgentSession = {
  id: "test-session-streaming",
  context: {
    content: ['<div class="card">Card Content</div>'],
    prompt: "Update card styling",
    options: {},
  },
  lastStatus: "Processing…",
  isStreaming: true,
  createdAt: Date.now() - 5000,
  lastUpdatedAt: Date.now() - 1000,
  position: { x: 200, y: 150 },
  selectionBounds: [
    {
      x: 150,
      y: 100,
      width: 250,
      height: 150,
      borderRadius: "8px",
      transform: "translate(0, 0)",
    },
  ],
  tagName: "div",
  componentName: "Card",
};

export const TEST_SESSION_WITH_ERROR: AgentSession = {
  id: "test-session-error",
  context: {
    content: ['<input type="text" />'],
    prompt: "Apply invalid CSS",
    options: {},
  },
  lastStatus: "Failed",
  isStreaming: false,
  createdAt: Date.now() - 15000,
  lastUpdatedAt: Date.now() - 14000,
  position: { x: 150, y: 250 },
  selectionBounds: [
    {
      x: 100,
      y: 220,
      width: 300,
      height: 45,
      borderRadius: "4px",
      transform: "translate(0, 0)",
    },
  ],
  tagName: "input",
  error: "Invalid CSS syntax",
};

export const TEST_SESSION_WITH_COMPONENT: AgentSession = {
  id: "test-session-component",
  context: {
    content: ['<nav><a href="/">Home</a><a href="/about">About</a></nav>'],
    prompt: "Style navigation",
    options: {},
  },
  lastStatus: "Completed successfully",
  isStreaming: false,
  createdAt: Date.now() - 30000,
  lastUpdatedAt: Date.now() - 28000,
  position: { x: 50, y: 50 },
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
  componentName: "Navigation",
};

export const TEST_SESSION_NESTED: AgentSession = {
  id: "test-session-nested",
  context: {
    content: ["<div><span><strong>Nested Text</strong></span></div>"],
    prompt: "Update nested element",
    options: {},
    sessionId: "test-session-basic",
  },
  lastStatus: "In progress",
  isStreaming: true,
  createdAt: Date.now() - 3000,
  lastUpdatedAt: Date.now() - 500,
  position: { x: 180, y: 120 },
  selectionBounds: [
    {
      x: 140,
      y: 90,
      width: 180,
      height: 80,
      borderRadius: "4px",
      transform: "translate(0, 0)",
    },
  ],
  tagName: "strong",
};

export const ALL_TEST_SESSIONS: AgentSession[] = [
  TEST_SESSION_BASIC,
  TEST_SESSION_STREAMING,
  TEST_SESSION_WITH_ERROR,
  TEST_SESSION_WITH_COMPONENT,
  TEST_SESSION_NESTED,
];

export const createTestSession = (
  overrides: Partial<AgentSession> = {},
): AgentSession => {
  return {
    id: `test-session-${Date.now()}`,
    context: {
      content: ["<div>Test Element</div>"],
      prompt: "Test prompt",
      options: {},
    },
    lastStatus: "Ready",
    isStreaming: false,
    createdAt: Date.now(),
    lastUpdatedAt: Date.now(),
    position: { x: 100, y: 100 },
    selectionBounds: [
      {
        x: 50,
        y: 50,
        width: 200,
        height: 100,
        borderRadius: "4px",
        transform: "translate(0, 0)",
      },
    ],
    tagName: "div",
    ...overrides,
  };
};
