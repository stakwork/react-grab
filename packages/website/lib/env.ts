interface EnvironmentConfig {
  useMocks: boolean;
  mockCerebrasUrl: string;
  realCerebrasModel: string;
}

const getEnvironmentConfig = (): EnvironmentConfig => {
  const useMocks = process.env.USE_MOCKS === "true";
  const mockCerebrasUrl = "http://localhost:3000/api/mock/cerebras";
  const realCerebrasModel = "cerebras/glm-4.6";

  return {
    useMocks,
    mockCerebrasUrl,
    realCerebrasModel,
  };
};

export const isMockMode = (): boolean => {
  return getEnvironmentConfig().useMocks;
};

export const getServiceUrl = (service: "cerebras"): string => {
  const config = getEnvironmentConfig();
  if (config.useMocks && service === "cerebras") {
    return config.mockCerebrasUrl;
  }
  return "";
};

export const getServiceApiKey = (service: "cerebras"): string | undefined => {
  if (isMockMode()) {
    return "mock-api-key";
  }
  return undefined;
};

export const getCerebrasModel = (): string => {
  const config = getEnvironmentConfig();
  return config.realCerebrasModel;
};