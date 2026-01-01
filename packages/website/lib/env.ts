interface EnvironmentConfig {
  useMocks: boolean
  visualEditEndpoint: string
  visualEditHealthCheckEndpoint: string
}

const getEnvironmentConfig = (): EnvironmentConfig => {
  const useMocks = process.env.USE_MOCKS === "true"
  
  return {
    useMocks,
    visualEditEndpoint: useMocks ? "/api/mock/visual-edit" : "/api/visual-edit",
    visualEditHealthCheckEndpoint: useMocks ? "/api/mock/check-visual-edit" : "/api/check-visual-edit",
  }
}

export const env = getEnvironmentConfig()