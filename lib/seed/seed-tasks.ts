import { MOCK_TASKS, generateTimestamp, generateId } from './constants'
import { withTransaction } from './mock-data'
import type { SeedOptions, MockTask } from './types'
import { TaskStatus } from './types'

export const seedTasks = async (options: SeedOptions = {}): Promise<number> => {
  return withTransaction(async () => {
    const tasks: MockTask[] = MOCK_TASKS.map((taskData, index) => {
      const createdAt = generateTimestamp(15 - index * 2)
      const completedAt = taskData.status === TaskStatus.COMPLETED
        ? generateTimestamp(3)
        : null

      return {
        id: generateId(),
        title: taskData.title,
        projectId: 'mock_project_id',
        assigneeId: 'mock_user_id',
        status: taskData.status,
        priority: taskData.priority,
        createdAt,
        completedAt,
      }
    })

    console.log(`Inserting ${tasks.length} tasks...`)

    return tasks.length
  })
}
