import { describe, it, expect, beforeEach, afterEach } from "vitest";
import {
  isUsingMocks,
  getCerebrasApiKey,
  getCerebrasBaseUrl,
  getMockCerebrasUrl,
  getVisualEditConfig,
} from "../lib/env";

describe("env", () => {
  const originalEnv = process.env;

  beforeEach(() => {
    process.env = { ...originalEnv };
  });

  afterEach(() => {
    process.env = originalEnv;
  });

  describe("isUsingMocks", () => {
    it('should return true when USE_MOCKS is "true"', () => {
      process.env.USE_MOCKS = "true";
      expect(isUsingMocks()).toBe(true);
    });

    it('should return false when USE_MOCKS is "false"', () => {
      process.env.USE_MOCKS = "false";
      expect(isUsingMocks()).toBe(false);
    });

    it("should return false when USE_MOCKS is not set", () => {
      delete process.env.USE_MOCKS;
      expect(isUsingMocks()).toBe(false);
    });

    it("should return false when USE_MOCKS is any other value", () => {
      process.env.USE_MOCKS = "yes";
      expect(isUsingMocks()).toBe(false);
    });
  });

  describe("getCerebrasApiKey", () => {
    it("should return the API key when set", () => {
      process.env.CEREBRAS_API_KEY = "test-api-key";
      expect(getCerebrasApiKey()).toBe("test-api-key");
    });

    it("should return undefined when not set", () => {
      delete process.env.CEREBRAS_API_KEY;
      expect(getCerebrasApiKey()).toBeUndefined();
    });
  });

  describe("getCerebrasBaseUrl", () => {
    it("should return the base URL when set", () => {
      process.env.CEREBRAS_BASE_URL = "https://api.cerebras.ai";
      expect(getCerebrasBaseUrl()).toBe("https://api.cerebras.ai");
    });

    it("should return undefined when not set", () => {
      delete process.env.CEREBRAS_BASE_URL;
      expect(getCerebrasBaseUrl()).toBeUndefined();
    });
  });

  describe("getMockCerebrasUrl", () => {
    it("should return custom URL when MOCK_CEREBRAS_URL is set", () => {
      process.env.MOCK_CEREBRAS_URL = "http://custom:4000/api/mock";
      expect(getMockCerebrasUrl()).toBe("http://custom:4000/api/mock");
    });

    it("should return default URL when MOCK_CEREBRAS_URL is not set", () => {
      delete process.env.MOCK_CEREBRAS_URL;
      expect(getMockCerebrasUrl()).toBe(
        "http://localhost:3000/api/mock/cerebras"
      );
    });
  });

  describe("getVisualEditConfig", () => {
    it("should return complete config object", () => {
      process.env.USE_MOCKS = "true";
      process.env.CEREBRAS_API_KEY = "test-key";
      process.env.CEREBRAS_BASE_URL = "https://api.test.com";
      process.env.MOCK_CEREBRAS_URL = "http://mock.test.com";

      const config = getVisualEditConfig();

      expect(config).toEqual({
        useMocks: true,
        apiKey: "test-key",
        baseUrl: "https://api.test.com",
        mockUrl: "http://mock.test.com",
      });
    });

    it("should return config with defaults when env vars not set", () => {
      delete process.env.USE_MOCKS;
      delete process.env.CEREBRAS_API_KEY;
      delete process.env.CEREBRAS_BASE_URL;
      delete process.env.MOCK_CEREBRAS_URL;

      const config = getVisualEditConfig();

      expect(config).toEqual({
        useMocks: false,
        apiKey: undefined,
        baseUrl: undefined,
        mockUrl: "http://localhost:3000/api/mock/cerebras",
      });
    });

    it("should handle partial configuration", () => {
      process.env.USE_MOCKS = "true";
      process.env.CEREBRAS_API_KEY = "test-key";

      const config = getVisualEditConfig();

      expect(config).toEqual({
        useMocks: true,
        apiKey: "test-key",
        baseUrl: undefined,
        mockUrl: "http://localhost:3000/api/mock/cerebras",
      });
    });
  });
});
