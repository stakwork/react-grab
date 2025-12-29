export const isUsingMocks = (): boolean => {
  return process.env.USE_MOCKS === "true";
};

export const getCerebrasApiKey = (): string | undefined => {
  return process.env.CEREBRAS_API_KEY;
};

export const getCerebrasBaseUrl = (): string | undefined => {
  return process.env.CEREBRAS_BASE_URL;
};

export const getMockCerebrasUrl = (): string => {
  return (
    process.env.MOCK_CEREBRAS_URL ||
    "http://localhost:3000/api/mock/cerebras"
  );
};

export interface VisualEditConfig {
  useMocks: boolean;
  apiKey: string | undefined;
  baseUrl: string | undefined;
  mockUrl: string;
}

export const getVisualEditConfig = (): VisualEditConfig => {
  return {
    useMocks: isUsingMocks(),
    apiKey: getCerebrasApiKey(),
    baseUrl: getCerebrasBaseUrl(),
    mockUrl: getMockCerebrasUrl(),
  };
};
