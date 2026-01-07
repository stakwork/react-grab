export interface SeedOptions {
  forceReseed?: boolean
  skipIdempotencyCheck?: boolean
}

export interface SeedResult {
  success: boolean
  message: string
  seededCounts: {
    users: number
    workspaces: number
    projects: number
    tasks: number
    integrations: number
    activityLogs: number
  }
}

export interface MockUser {
  id: string
  email: string
  name: string
  role: UserRole
  status: UserStatus
  createdAt: Date
  lastLoginAt: Date | null
}

export interface MockWorkspace {
  id: string
  name: string
  ownerId: string
  status: WorkspaceStatus
  createdAt: Date
  memberCount: number
}

export interface MockProject {
  id: string
  name: string
  workspaceId: string
  status: ProjectStatus
  createdAt: Date
  completedAt: Date | null
}

export interface MockTask {
  id: string
  title: string
  projectId: string
  assigneeId: string
  status: TaskStatus
  priority: TaskPriority
  createdAt: Date
  completedAt: Date | null
}

export interface MockIntegration {
  id: string
  workspaceId: string
  type: IntegrationType
  status: IntegrationStatus
  config: Record<string, unknown>
  createdAt: Date
}

export interface MockActivityLog {
  id: string
  userId: string
  action: string
  entityType: string
  entityId: string
  metadata: Record<string, unknown>
  createdAt: Date
}

export enum UserRole {
  ADMIN = 'ADMIN',
  MEMBER = 'MEMBER',
  VIEWER = 'VIEWER',
}

export enum UserStatus {
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE',
  SUSPENDED = 'SUSPENDED',
}

export enum WorkspaceStatus {
  ACTIVE = 'ACTIVE',
  ARCHIVED = 'ARCHIVED',
  SUSPENDED = 'SUSPENDED',
}

export enum ProjectStatus {
  ACTIVE = 'ACTIVE',
  COMPLETED = 'COMPLETED',
  ARCHIVED = 'ARCHIVED',
  ON_HOLD = 'ON_HOLD',
}

export enum TaskStatus {
  TODO = 'TODO',
  IN_PROGRESS = 'IN_PROGRESS',
  COMPLETED = 'COMPLETED',
  BLOCKED = 'BLOCKED',
}

export enum TaskPriority {
  LOW = 'LOW',
  MEDIUM = 'MEDIUM',
  HIGH = 'HIGH',
  URGENT = 'URGENT',
}

export enum IntegrationType {
  SLACK = 'SLACK',
  GITHUB = 'GITHUB',
  JIRA = 'JIRA',
  LINEAR = 'LINEAR',
}

export enum IntegrationStatus {
  CONNECTED = 'CONNECTED',
  DISCONNECTED = 'DISCONNECTED',
  ERROR = 'ERROR',
}
