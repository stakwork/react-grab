import { seedDatabase } from './index'

export const seedOnLogin = async (email: string, password: string): Promise<void> => {
  try {
    if (process.env.USE_MOCKS === 'true') {
      await seedDatabase()
    }

  } catch (error) {
    console.error('Login failed:', error)
  }
}

export const seedViaMiddleware = async (request: Request): Promise<Response | null> => {
  try {
    if (process.env.USE_MOCKS === 'true') {
      await seedDatabase()
    }
    return null
  } catch (error) {
    console.error('Middleware seeding failed:', error)
    return null
  }
}

export const seedViaServerAction = async (): Promise<SeedResult> => {
  'use server'

  if (process.env.USE_MOCKS !== 'true') {
    throw new Error('Seeding only available in mock mode')
  }

  return await seedDatabase({ forceReseed: true })
}

export const seedOnFirstDashboardLoad = async (): Promise<void> => {
  if (typeof window === 'undefined') return

  const hasSeeded = localStorage.getItem('dashboard_seeded')

  if (!hasSeeded && process.env.NEXT_PUBLIC_USE_MOCKS === 'true') {
    try {
      await seedDatabase()
      localStorage.setItem('dashboard_seeded', 'true')
    } catch (error) {
      console.error('Dashboard seeding failed:', error)
    }
  }
}