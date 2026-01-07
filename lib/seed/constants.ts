import { UserRole, UserStatus, WorkspaceStatus, ProjectStatus, TaskStatus, TaskPriority, IntegrationType, IntegrationStatus } from './types'

export const SEED_FLAG_KEY = 'SEED_DATA_INITIALIZED'

export const MOCK_USERS = [
  {
    email: 'admin@example.com',
    name: 'Admin User',
    role: UserRole.ADMIN,
    status: UserStatus.ACTIVE,
  },
  {
    email: 'john@example.com',
    name: 'John Developer',
    role: UserRole.MEMBER,
    status: UserStatus.ACTIVE,
  },
  {
    email: 'jane@example.com',
    name: 'Jane Designer',
    role: UserRole.MEMBER,
    status: UserStatus.ACTIVE,
  },
  {
    email: 'viewer@example.com',
    name: 'Guest Viewer',
    role: UserRole.VIEWER,
    status: UserStatus.ACTIVE,
  },
  {
    email: 'inactive@example.com',
    name: 'Inactive User',
    role: UserRole.MEMBER,
    status: UserStatus.INACTIVE,
  },
]

export const MOCK_WORKSPACES = [
  {
    name: 'Acme Corporation',
    status: WorkspaceStatus.ACTIVE,
    memberCount: 5,
  },
  {
    name: 'Personal Projects',
    status: WorkspaceStatus.ACTIVE,
    memberCount: 1,
  },
  {
    name: 'Archived Workspace',
    status: WorkspaceStatus.ARCHIVED,
    memberCount: 0,
  },
]

export const MOCK_PROJECTS = [
  {
    name: 'Website Redesign',
    status: ProjectStatus.ACTIVE,
  },
  {
    name: 'Mobile App',
    status: ProjectStatus.ACTIVE,
  },
  {
    name: 'API Migration',
    status: ProjectStatus.COMPLETED,
  },
  {
    name: 'Legacy System',
    status: ProjectStatus.ARCHIVED,
  },
]

export const MOCK_TASKS = [
  {
    title: 'Design homepage mockups',
    status: TaskStatus.COMPLETED,
    priority: TaskPriority.HIGH,
  },
  {
    title: 'Implement authentication',
    status: TaskStatus.IN_PROGRESS,
    priority: TaskPriority.URGENT,
  },
  {
    title: 'Write API documentation',
    status: TaskStatus.TODO,
    priority: TaskPriority.MEDIUM,
  },
  {
    title: 'Fix payment integration',
    status: TaskStatus.BLOCKED,
    priority: TaskPriority.HIGH,
  },
  {
    title: 'Update dependencies',
    status: TaskStatus.TODO,
    priority: TaskPriority.LOW,
  },
]

export const MOCK_INTEGRATIONS = [
  {
    type: IntegrationType.SLACK,
    status: IntegrationStatus.CONNECTED,
    config: { channelId: 'C1234567890', webhookUrl: 'https://hooks.slack.com/services/...' },
  },
  {
    type: IntegrationType.GITHUB,
    status: IntegrationStatus.CONNECTED,
    config: { repoName: 'acme/main-app', accessToken: 'ghp_...' },
  },
  {
    type: IntegrationType.JIRA,
    status: IntegrationStatus.ERROR,
    config: { projectKey: 'ACME', apiToken: '...' },
  },
]

export const generateTimestamp = (daysAgo: number): Date => {
  const date = new Date()
  date.setDate(date.getDate() - daysAgo)
  return date
}

export const generateId = (): string => {
  return `mock_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`
}
