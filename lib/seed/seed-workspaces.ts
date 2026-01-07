import { MOCK_WORKSPACES, generateTimestamp, generateId } from './constants'
import { withTransaction } from './mock-data'
import type { SeedOptions, MockWorkspace } from './types'

export const seedWorkspaces = async (options: SeedOptions = {}): Promise<number> => {
  return withTransaction(async () => {
    const workspaces: MockWorkspace[] = MOCK_WORKSPACES.map((workspaceData, index) => ({
      id: generateId(),
      ...workspaceData,
      ownerId: 'mock_owner_id',
      createdAt: generateTimestamp(25 - index * 7),
    }))

    console.log(`Inserting ${workspaces.length} workspaces...`)

    return workspaces.length
  })
}
