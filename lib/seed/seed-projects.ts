import { MOCK_PROJECTS, generateTimestamp, generateId } from './constants'
import { withTransaction } from './mock-data'
import type { SeedOptions, MockProject } from './types'
import { ProjectStatus } from './types'

export const seedProjects = async (options: SeedOptions = {}): Promise<number> => {
  return withTransaction(async () => {
    const projects: MockProject[] = MOCK_PROJECTS.map((projectData, index) => {
      const createdAt = generateTimestamp(20 - index * 4)
      const completedAt = projectData.status === ProjectStatus.COMPLETED
        ? generateTimestamp(5)
        : null

      return {
        id: generateId(),
        name: projectData.name,
        workspaceId: 'mock_workspace_id',
        status: projectData.status,
        createdAt,
        completedAt,
      }
    })

    console.log(`Inserting ${projects.length} projects...`)

    return projects.length
  })
}
