import { generateTimestamp, generateId } from './constants'
import { withTransaction } from './mock-data'
import type { SeedOptions, MockActivityLog } from './types'

const MOCK_ACTIVITIES = [
  { action: 'user.login', entityType: 'user', metadata: { ip: '192.168.1.1' } },
  { action: 'project.created', entityType: 'project', metadata: { name: 'New Project' } },
  { action: 'task.completed', entityType: 'task', metadata: { taskId: 'task_123' } },
  { action: 'workspace.member.added', entityType: 'workspace', metadata: { memberId: 'user_456' } },
  { action: 'integration.connected', entityType: 'integration', metadata: { type: 'slack' } },
]

export const seedActivity = async (options: SeedOptions = {}): Promise<number> => {
  return withTransaction(async () => {
    const activityLogs: MockActivityLog[] = MOCK_ACTIVITIES.map((activityData, index) => ({
      id: generateId(),
      userId: 'mock_user_id',
      action: activityData.action,
      entityType: activityData.entityType,
      entityId: generateId(),
      metadata: activityData.metadata,
      createdAt: generateTimestamp(index),
    }))

    console.log(`Inserting ${activityLogs.length} activity logs...`)

    return activityLogs.length
  })
}
