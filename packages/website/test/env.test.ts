import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import {
  isMockMode,
  getServiceUrl,
  getServiceApiKey,
  getCerebrasModel,
} from "../lib/env";

describe("Environment Configuration", () => {
  const originalEnv = process.env;

  beforeEach(() => {
    vi.resetModules();
    process.env = { ...originalEnv };
  });

  afterEach(() => {
    process.env = originalEnv;
  });

  describe("isMockMode", () => {
    it("should return true when USE_MOCKS is 'true'", () => {
      process.env.USE_MOCKS = "true";
      expect(isMockMode()).toBe(true);
    });

    it("should return false when USE_MOCKS is not set", () => {
      delete process.env.USE_MOCKS;
      expect(isMockMode()).toBe(false);
    });

    it("should return false when USE_MOCKS is 'false'", () => {
      process.env.USE_MOCKS = "false";
      expect(isMockMode()).toBe(false);
    });

    it("should return false when USE_MOCKS is any other value", () => {
      process.env.USE_MOCKS = "1";
      expect(isMockMode()).toBe(false);
    });
  });

  describe("getServiceUrl", () => {
    it("should return mock URL for cerebras when in mock mode", () => {
      process.env.USE_MOCKS = "true";
      expect(getServiceUrl("cerebras")).toBe(
        "http://localhost:3000/api/mock/cerebras",
      );
    });

    it("should return empty string for cerebras when not in mock mode", () => {
      process.env.USE_MOCKS = "false";
      expect(getServiceUrl("cerebras")).toBe("");
    });

    it("should return empty string when USE_MOCKS is not set", () => {
      delete process.env.USE_MOCKS;
      expect(getServiceUrl("cerebras")).toBe("");
    });
  });

  describe("getServiceApiKey", () => {
    it("should return mock API key when in mock mode", () => {
      process.env.USE_MOCKS = "true";
      expect(getServiceApiKey("cerebras")).toBe("mock-api-key");
    });

    it("should return undefined when not in mock mode", () => {
      process.env.USE_MOCKS = "false";
      expect(getServiceApiKey("cerebras")).toBeUndefined();
    });

    it("should return undefined when USE_MOCKS is not set", () => {
      delete process.env.USE_MOCKS;
      expect(getServiceApiKey("cerebras")).toBeUndefined();
    });
  });

  describe("getCerebrasModel", () => {
    it("should return the correct model name", () => {
      expect(getCerebrasModel()).toBe("cerebras/glm-4.6");
    });

    it("should return the same model name regardless of mock mode", () => {
      process.env.USE_MOCKS = "true";
      const modelInMockMode = getCerebrasModel();
      process.env.USE_MOCKS = "false";
      const modelInRealMode = getCerebrasModel();
      expect(modelInMockMode).toBe(modelInRealMode);
      expect(modelInMockMode).toBe("cerebras/glm-4.6");
    });
  });
});
