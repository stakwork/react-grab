interface MockRequest {
  requestId: string;
  messages: Array<{ role: string; content: string }>;
  timestamp: number;
}

interface MockState {
  requests: Map<string, MockRequest>;
}

const createMockState = (): MockState => {
  return {
    requests: new Map(),
  };
};

const mockState = createMockState();

const generateMockCode = (userMessage: string): string => {
  const lowerMessage = userMessage.toLowerCase();

  if (lowerMessage.includes("text") || lowerMessage.includes("content")) {
    return `// Changes element text based on user request
$el.textContent = "Updated content"`;
  }

  if (lowerMessage.includes("class") || lowerMessage.includes("style")) {
    return `// Adds CSS class to element
$el.classList.add("highlighted")`;
  }

  if (lowerMessage.includes("hide") || lowerMessage.includes("remove")) {
    return `// Hides the element
$el.style.display = "none"`;
  }

  if (
    lowerMessage.includes("color") ||
    lowerMessage.includes("background") ||
    lowerMessage.includes("bg")
  ) {
    return `// Changes element color
$el.style.backgroundColor = "#3b82f6"`;
  }

  if (
    lowerMessage.includes("animate") ||
    lowerMessage.includes("animation") ||
    lowerMessage.includes("fade") ||
    lowerMessage.includes("slide")
  ) {
    return `// Adds animation to element
const styleId = 'mock-animation';
if (!document.getElementById(styleId)) {
  const style = document.createElement('style');
  style.id = styleId;
  style.textContent = '@keyframes mockFade { 0% { opacity: 1; } 50% { opacity: 0.5; } 100% { opacity: 1; } }';
  document.head.appendChild(style);
}
$el.style.animation = 'mockFade 2s infinite'`;
  }

  return `// Modifies element based on user request
$el.setAttribute("data-modified", "true")`;
};

export const storeMockRequest = (
  requestId: string,
  messages: Array<{ role: string; content: string }>,
): void => {
  mockState.requests.set(requestId, {
    requestId,
    messages,
    timestamp: Date.now(),
  });
};

export const generateMockResponse = (
  messages: Array<{ role: string; content: string }>,
): string => {
  const lastUserMessage =
    messages
      .filter((message) => message.role === "user")
      .pop()?.content ?? "";
  return generateMockCode(lastUserMessage);
};

export const getMockRequestHistory = (): MockRequest[] => {
  return Array.from(mockState.requests.values());
};

export const clearMockState = (): void => {
  mockState.requests.clear();
};