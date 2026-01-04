import { describe, it, expect, beforeEach, vi } from "vitest";

const mockIsMockMode = vi.fn();

vi.mock("@/lib/env", () => ({
  isMockMode: mockIsMockMode,
}));

describe("Check Visual Edit API Route", () => {
  let GET: () => Response;
  let OPTIONS: () => Response;

  beforeEach(async () => {
    vi.resetModules();
    vi.clearAllMocks();

    const route = await import("../app/api/check-visual-edit/route");
    GET = route.GET;
    OPTIONS = route.OPTIONS;
  });

  describe("OPTIONS", () => {
    it("should return CORS headers", () => {
      const response = OPTIONS();

      expect(response.status).toBe(204);
      expect(response.headers.get("Access-Control-Allow-Origin")).toBe("*");
      expect(response.headers.get("Access-Control-Allow-Methods")).toBe("GET, OPTIONS");
      expect(response.headers.get("Access-Control-Allow-Headers")).toBe("Content-Type");
    });
  });

  describe("GET", () => {
    it("should return healthy status with mock mode disabled", async () => {
      mockIsMockMode.mockReturnValue(false);

      const response = GET();
      const data = await response.json();

      expect(response.status).toBe(200);
      expect(response.headers.get("Content-Type")).toBe("application/json");
      expect(data).toEqual({
        healthy: true,
        mockMode: false,
      });
    });

    it("should return healthy status with mock mode enabled", async () => {
      mockIsMockMode.mockReturnValue(true);

      const response = GET();
      const data = await response.json();

      expect(response.status).toBe(200);
      expect(response.headers.get("Content-Type")).toBe("application/json");
      expect(data).toEqual({
        healthy: true,
        mockMode: true,
      });
    });

    it("should include CORS headers", async () => {
      mockIsMockMode.mockReturnValue(false);

      const response = GET();

      expect(response.headers.get("Access-Control-Allow-Origin")).toBe("*");
      expect(response.headers.get("Access-Control-Allow-Methods")).toBe("GET, OPTIONS");
    });

    it("should call isMockMode function", async () => {
      mockIsMockMode.mockReturnValue(true);

      GET();

      expect(mockIsMockMode).toHaveBeenCalledTimes(1);
    });
  });
});
