import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";

const mockIsMockMode = vi.fn();
const mockGenerateMockResponse = vi.fn();
const mockStoreMockRequest = vi.fn();

vi.mock("@/lib/env", () => ({
  isMockMode: mockIsMockMode,
}));

vi.mock("@/lib/mock-cerebras-state", () => ({
  generateMockResponse: mockGenerateMockResponse,
  storeMockRequest: mockStoreMockRequest,
}));

describe("Mock Cerebras API Route", () => {
  let POST: (request: Request) => Promise<Response>;
  let OPTIONS: () => Response;

  beforeEach(async () => {
    vi.resetModules();
    vi.clearAllMocks();
    
    const route = await import("../app/api/mock/cerebras/route");
    POST = route.POST;
    OPTIONS = route.OPTIONS;
  });

  afterEach(() => {
    vi.clearAllMocks();
  });

  describe("OPTIONS", () => {
    it("should return CORS headers", () => {
      const response = OPTIONS();

      expect(response.status).toBe(204);
      expect(response.headers.get("Access-Control-Allow-Origin")).toBe("*");
      expect(response.headers.get("Access-Control-Allow-Methods")).toBe(
        "POST, OPTIONS",
      );
      expect(response.headers.get("Access-Control-Allow-Headers")).toBe(
        "Content-Type",
      );
    });
  });

  describe("POST", () => {
    describe("when not in mock mode", () => {
      it("should return 403 error", async () => {
        mockIsMockMode.mockReturnValue(false);

        const request = new Request("http://localhost:3000/api/mock/cerebras", {
          method: "POST",
          body: JSON.stringify({ messages: [{ role: "user", content: "test" }] }),
        });

        const response = await POST(request);
        const data = await response.json();

        expect(response.status).toBe(403);
        expect(data.error).toBe("Mock endpoint not available outside mock mode");
        expect(mockStoreMockRequest).not.toHaveBeenCalled();
        expect(mockGenerateMockResponse).not.toHaveBeenCalled();
      });
    });

    describe("when in mock mode", () => {
      beforeEach(() => {
        mockIsMockMode.mockReturnValue(true);
      });

      it("should return 400 for invalid JSON", async () => {
        const request = new Request("http://localhost:3000/api/mock/cerebras", {
          method: "POST",
          body: "invalid json",
        });

        const response = await POST(request);
        const data = await response.json();

        expect(response.status).toBe(400);
        expect(data.error).toBe("Invalid JSON");
      });

      it("should return 400 for missing messages", async () => {
        const request = new Request("http://localhost:3000/api/mock/cerebras", {
          method: "POST",
          body: JSON.stringify({}),
        });

        const response = await POST(request);
        const data = await response.json();

        expect(response.status).toBe(400);
        expect(data.error).toBe("messages array is required");
      });

      it("should return 400 for empty messages array", async () => {
        const request = new Request("http://localhost:3000/api/mock/cerebras", {
          method: "POST",
          body: JSON.stringify({ messages: [] }),
        });

        const response = await POST(request);
        const data = await response.json();

        expect(response.status).toBe(400);
        expect(data.error).toBe("messages array is required");
      });

      it("should generate and return mock code for valid request", async () => {
        const messages = [{ role: "user" as const, content: "change text" }];
        const mockCode = "$el.textContent = 'Updated content'";
        mockGenerateMockResponse.mockReturnValue(mockCode);

        const request = new Request("http://localhost:3000/api/mock/cerebras", {
          method: "POST",
          body: JSON.stringify({ messages }),
        });

        const response = await POST(request);
        const responseText = await response.text();

        expect(response.status).toBe(200);
        expect(response.headers.get("Content-Type")).toBe("text/javascript");
        expect(response.headers.get("Cache-Control")).toBe(
          "no-cache, no-store, must-revalidate",
        );
        expect(responseText).toBe(mockCode);
        expect(mockStoreMockRequest).toHaveBeenCalled();
        expect(mockGenerateMockResponse).toHaveBeenCalledWith(messages);
      });

      it("should store request with generated ID", async () => {
        const messages = [{ role: "user" as const, content: "test" }];
        mockGenerateMockResponse.mockReturnValue("// mock code");

        const request = new Request("http://localhost:3000/api/mock/cerebras", {
          method: "POST",
          body: JSON.stringify({ messages }),
        });

        await POST(request);

        expect(mockStoreMockRequest).toHaveBeenCalledTimes(1);
        const [requestId, storedMessages] = mockStoreMockRequest.mock.calls[0];
        expect(requestId).toMatch(/^mock-\d+-[a-z0-9]+$/);
        expect(storedMessages).toEqual(messages);
      });

      it("should include CORS headers in response", async () => {
        const messages = [{ role: "user" as const, content: "test" }];
        mockGenerateMockResponse.mockReturnValue("// code");

        const request = new Request("http://localhost:3000/api/mock/cerebras", {
          method: "POST",
          body: JSON.stringify({ messages }),
        });

        const response = await POST(request);

        expect(response.headers.get("Access-Control-Allow-Origin")).toBe("*");
        expect(response.headers.get("Access-Control-Allow-Methods")).toBe(
          "POST, OPTIONS",
        );
      });

      it("should handle multiple messages in conversation", async () => {
        const messages = [
          { role: "user" as const, content: "first message" },
          { role: "assistant" as const, content: "first response" },
          { role: "user" as const, content: "second message" },
        ];
        mockGenerateMockResponse.mockReturnValue("// response code");

        const request = new Request("http://localhost:3000/api/mock/cerebras", {
          method: "POST",
          body: JSON.stringify({ messages }),
        });

        const response = await POST(request);

        expect(response.status).toBe(200);
        expect(mockGenerateMockResponse).toHaveBeenCalledWith(messages);
      });
    });
  });
});
