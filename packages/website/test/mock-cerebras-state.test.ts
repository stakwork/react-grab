import { describe, it, expect, beforeEach } from "vitest";
import {
  storeMockRequest,
  generateMockResponse,
  getMockRequestHistory,
  clearMockState,
} from "../lib/mock-cerebras-state";

describe("Mock Cerebras State Manager", () => {
  beforeEach(() => {
    clearMockState();
  });

  describe("storeMockRequest", () => {
    it("should store a request with correct structure", () => {
      const requestId = "test-request-1";
      const messages = [
        { role: "user", content: "change text" },
        { role: "assistant", content: "code" },
      ];

      storeMockRequest(requestId, messages);
      const history = getMockRequestHistory();

      expect(history).toHaveLength(1);
      expect(history[0].requestId).toBe(requestId);
      expect(history[0].messages).toEqual(messages);
      expect(history[0].timestamp).toBeGreaterThan(0);
    });

    it("should store multiple requests", () => {
      storeMockRequest("req-1", [{ role: "user", content: "test 1" }]);
      storeMockRequest("req-2", [{ role: "user", content: "test 2" }]);
      storeMockRequest("req-3", [{ role: "user", content: "test 3" }]);

      const history = getMockRequestHistory();
      expect(history).toHaveLength(3);
      expect(history.map((r) => r.requestId)).toEqual(["req-1", "req-2", "req-3"]);
    });

    it("should overwrite request with same ID", () => {
      const requestId = "same-id";
      storeMockRequest(requestId, [{ role: "user", content: "first" }]);
      storeMockRequest(requestId, [{ role: "user", content: "second" }]);

      const history = getMockRequestHistory();
      expect(history).toHaveLength(1);
      expect(history[0].messages[0].content).toBe("second");
    });
  });

  describe("generateMockResponse", () => {
    describe("text manipulation patterns", () => {
      it("should generate text content change code for 'text' keyword", () => {
        const messages = [{ role: "user", content: "change the text" }];
        const code = generateMockResponse(messages);

        expect(code).toContain("textContent");
        expect(code).toContain("$el");
        expect(code).toContain("Updated content");
      });

      it("should generate text content change code for 'content' keyword", () => {
        const messages = [{ role: "user", content: "update content" }];
        const code = generateMockResponse(messages);

        expect(code).toContain("textContent");
        expect(code).toContain("$el");
      });
    });

    describe("class manipulation patterns", () => {
      it("should generate class addition code for 'class' keyword", () => {
        const messages = [{ role: "user", content: "add a class" }];
        const code = generateMockResponse(messages);

        expect(code).toContain("classList.add");
        expect(code).toContain("highlighted");
        expect(code).toContain("$el");
      });

      it("should generate class addition code for 'style' keyword", () => {
        const messages = [{ role: "user", content: "apply style" }];
        const code = generateMockResponse(messages);

        expect(code).toContain("classList.add");
      });
    });

    describe("visibility patterns", () => {
      it("should generate hide code for 'hide' keyword", () => {
        const messages = [{ role: "user", content: "hide the element" }];
        const code = generateMockResponse(messages);

        expect(code).toContain("display");
        expect(code).toContain("none");
        expect(code).toContain("$el.style");
      });

      it("should generate hide code for 'remove' keyword", () => {
        const messages = [{ role: "user", content: "remove this" }];
        const code = generateMockResponse(messages);

        expect(code).toContain("display");
        expect(code).toContain("none");
      });
    });

    describe("color patterns", () => {
      it("should generate color change code for 'color' keyword", () => {
        const messages = [{ role: "user", content: "change color" }];
        const code = generateMockResponse(messages);

        expect(code).toContain("backgroundColor");
        expect(code).toContain("#3b82f6");
        expect(code).toContain("$el.style");
      });

      it("should generate color change code for 'background' keyword", () => {
        const messages = [{ role: "user", content: "set background" }];
        const code = generateMockResponse(messages);

        expect(code).toContain("backgroundColor");
      });

      it("should generate color change code for 'bg' keyword", () => {
        const messages = [{ role: "user", content: "update bg" }];
        const code = generateMockResponse(messages);

        expect(code).toContain("backgroundColor");
      });
    });

    describe("animation patterns", () => {
      it("should generate animation code for 'animate' keyword", () => {
        const messages = [{ role: "user", content: "animate this" }];
        const code = generateMockResponse(messages);

        expect(code).toContain("animation");
        expect(code).toContain("@keyframes");
        expect(code).toContain("mockFade");
        expect(code).toContain("document.createElement('style')");
      });

      it("should generate animation code for 'animation' keyword", () => {
        const messages = [{ role: "user", content: "add animation" }];
        const code = generateMockResponse(messages);

        expect(code).toContain("animation");
        expect(code).toContain("mockFade");
      });

      it("should generate animation code for 'fade' keyword", () => {
        const messages = [{ role: "user", content: "fade in" }];
        const code = generateMockResponse(messages);

        expect(code).toContain("animation");
        expect(code).toContain("mockFade");
      });

      it("should generate animation code for 'slide' keyword", () => {
        const messages = [{ role: "user", content: "slide left" }];
        const code = generateMockResponse(messages);

        expect(code).toContain("animation");
        expect(code).toContain("mockFade");
      });
    });

    describe("default pattern", () => {
      it("should generate default code for unmatched patterns", () => {
        const messages = [{ role: "user", content: "do something random" }];
        const code = generateMockResponse(messages);

        expect(code).toContain("setAttribute");
        expect(code).toContain("data-modified");
        expect(code).toContain("true");
        expect(code).toContain("$el");
      });

      it("should generate default code for empty message", () => {
        const messages = [{ role: "user", content: "" }];
        const code = generateMockResponse(messages);

        expect(code).toContain("setAttribute");
        expect(code).toContain("data-modified");
      });
    });

    describe("message handling", () => {
      it("should use the last user message", () => {
        const messages = [
          { role: "user", content: "hide this" },
          { role: "assistant", content: "some code" },
          { role: "user", content: "change text instead" },
        ];
        const code = generateMockResponse(messages);

        expect(code).toContain("textContent");
        expect(code).not.toContain("display");
      });

      it("should handle messages without user role", () => {
        const messages = [{ role: "assistant", content: "some code" }];
        const code = generateMockResponse(messages);

        expect(code).toContain("setAttribute");
        expect(code).toContain("data-modified");
      });

      it("should handle empty messages array", () => {
        const messages: Array<{ role: string; content: string }> = [];
        const code = generateMockResponse(messages);

        expect(code).toContain("setAttribute");
        expect(code).toContain("data-modified");
      });
    });

    describe("case insensitivity", () => {
      it("should match patterns regardless of case", () => {
        const upperCase = generateMockResponse([
          { role: "user", content: "CHANGE TEXT" },
        ]);
        const lowerCase = generateMockResponse([
          { role: "user", content: "change text" },
        ]);
        const mixedCase = generateMockResponse([
          { role: "user", content: "ChAnGe TeXt" },
        ]);

        expect(upperCase).toContain("textContent");
        expect(lowerCase).toContain("textContent");
        expect(mixedCase).toContain("textContent");
      });
    });
  });

  describe("getMockRequestHistory", () => {
    it("should return empty array when no requests stored", () => {
      const history = getMockRequestHistory();
      expect(history).toEqual([]);
    });

    it("should return all stored requests", () => {
      storeMockRequest("req-1", [{ role: "user", content: "test 1" }]);
      storeMockRequest("req-2", [{ role: "user", content: "test 2" }]);

      const history = getMockRequestHistory();
      expect(history).toHaveLength(2);
    });

    it("should return requests in insertion order", () => {
      storeMockRequest("req-1", [{ role: "user", content: "first" }]);
      storeMockRequest("req-2", [{ role: "user", content: "second" }]);
      storeMockRequest("req-3", [{ role: "user", content: "third" }]);

      const history = getMockRequestHistory();
      expect(history[0].requestId).toBe("req-1");
      expect(history[1].requestId).toBe("req-2");
      expect(history[2].requestId).toBe("req-3");
    });
  });

  describe("clearMockState", () => {
    it("should clear all stored requests", () => {
      storeMockRequest("req-1", [{ role: "user", content: "test 1" }]);
      storeMockRequest("req-2", [{ role: "user", content: "test 2" }]);
      storeMockRequest("req-3", [{ role: "user", content: "test 3" }]);

      expect(getMockRequestHistory()).toHaveLength(3);

      clearMockState();

      expect(getMockRequestHistory()).toHaveLength(0);
      expect(getMockRequestHistory()).toEqual([]);
    });

    it("should allow storing new requests after clearing", () => {
      storeMockRequest("req-1", [{ role: "user", content: "test 1" }]);
      clearMockState();
      storeMockRequest("req-2", [{ role: "user", content: "test 2" }]);

      const history = getMockRequestHistory();
      expect(history).toHaveLength(1);
      expect(history[0].requestId).toBe("req-2");
    });
  });
});
