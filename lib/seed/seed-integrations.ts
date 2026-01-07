import { MOCK_INTEGRATIONS, generateTimestamp, generateId } from './constants'
import { withTransaction } from './mock-data'
import type { SeedOptions, MockIntegration } from './types'

export const seedIntegrations = async (options: SeedOptions = {}): Promise<number> => {
  return withTransaction(async () => {
    const integrations: MockIntegration[] = MOCK_INTEGRATIONS.map((integrationData, index) => ({
      id: generateId(),
      workspaceId: 'mock_workspace_id',
      type: integrationData.type,
      status: integrationData.status,
      config: integrationData.config,
      createdAt: generateTimestamp(10 - index * 2),
    }))

    console.log(`Inserting ${integrations.length} integrations...`)

    return integrations.length
  })
}
