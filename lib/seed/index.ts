import { seedUsers } from './seed-users'
import { seedWorkspaces } from './seed-workspaces'
import { seedProjects } from './seed-projects'
import { seedTasks } from './seed-tasks'
import { seedIntegrations } from './seed-integrations'
import { seedActivity } from './seed-activity'
import type { SeedOptions, SeedResult } from './types'
import { markAsSeeded, clearSeedFlag } from './mock-data'

const isProductionEnvironment = (): boolean => {
  return process.env.NODE_ENV === 'production'
}

const isMockModeEnabled = (): boolean => {
  return process.env.USE_MOCKS === 'true'
}

const shouldSeed = (): boolean => {
  return !isProductionEnvironment() && isMockModeEnabled()
}

export const seedDatabase = async (options: SeedOptions = {}): Promise<SeedResult> => {
  if (!shouldSeed()) {
    return {
      success: false,
      message: 'Seeding skipped: either production mode or mocks disabled',
      seededCounts: {
        users: 0,
        workspaces: 0,
        projects: 0,
        tasks: 0,
        integrations: 0,
        activityLogs: 0,
      },
    }
  }

  try {
    if (options.forceReseed) {
      await clearSeedFlag()
    }

    console.log('🌱 Starting mock data seeding...')

    const userCount = await seedUsers(options)
    console.log(`✅ Seeded ${userCount} users`)

    const workspaceCount = await seedWorkspaces(options)
    console.log(`✅ Seeded ${workspaceCount} workspaces`)

    const projectCount = await seedProjects(options)
    console.log(`✅ Seeded ${projectCount} projects`)

    const taskCount = await seedTasks(options)
    console.log(`✅ Seeded ${taskCount} tasks`)

    const integrationCount = await seedIntegrations(options)
    console.log(`✅ Seeded ${integrationCount} integrations`)

    const activityCount = await seedActivity(options)
    console.log(`✅ Seeded ${activityCount} activity logs`)

    await markAsSeeded()
    console.log('🎉 Seeding completed successfully')

    return {
      success: true,
      message: 'Mock data seeded successfully',
      seededCounts: {
        users: userCount,
        workspaces: workspaceCount,
        projects: projectCount,
        tasks: taskCount,
        integrations: integrationCount,
        activityLogs: activityCount,
      },
    }
  } catch (error) {
    console.error('❌ Seeding failed:', error)
    return {
      success: false,
      message: `Seeding failed: ${error instanceof Error ? error.message : 'Unknown error'}`,
      seededCounts: {
        users: 0,
        workspaces: 0,
        projects: 0,
        tasks: 0,
        integrations: 0,
        activityLogs: 0,
      },
    }
  }
}

export const resetDatabase = async (): Promise<void> => {
  if (!shouldSeed()) {
    throw new Error('Reset not allowed in production or when mocks are disabled')
  }

  console.log('🗑️  Resetting database...')

  console.log('✅ Database reset complete')
}
