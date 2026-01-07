import { describe, it, expect, beforeEach, afterEach } from 'vitest'
import { seedDatabase, resetDatabase } from '../index'
import { seedUsers } from '../seed-users'

describe('Mock Seed System', () => {
  const originalEnv = process.env.NODE_ENV

  beforeEach(() => {
    process.env.NODE_ENV = 'development'
    process.env.USE_MOCKS = 'true'
  })

  afterEach(() => {
    process.env.NODE_ENV = originalEnv
  })

  describe('Environment Guards', () => {
    it('should not seed in production', async () => {
      process.env.NODE_ENV = 'production'

      const result = await seedDatabase()

      expect(result.success).toBe(false)
      expect(result.message).toContain('production')
    })

    it('should not seed when mocks disabled', async () => {
      process.env.USE_MOCKS = 'false'

      const result = await seedDatabase()

      expect(result.success).toBe(false)
      expect(result.message).toContain('mocks disabled')
    })

    it('should seed in development with mocks enabled', async () => {
      const result = await seedDatabase()

      expect(result.success).toBe(true)
    })
  })

  describe('Idempotency', () => {
    it('should not duplicate data on subsequent runs', async () => {
      const firstRun = await seedDatabase()
      const secondRun = await seedDatabase()

      expect(firstRun.success).toBe(true)
      expect(secondRun.seededCounts.users).toBe(0)
    })

    it('should force reseed when option provided', async () => {
      await seedDatabase()
      const result = await seedDatabase({ forceReseed: true })

      expect(result.success).toBe(true)
      expect(result.seededCounts.users).toBeGreaterThan(0)
    })
  })

  describe('Entity Seeders', () => {
    it('should seed users with varied states', async () => {
      const count = await seedUsers({ skipIdempotencyCheck: true })

      expect(count).toBeGreaterThan(0)
    })

    it('should seed all entity types', async () => {
      const result = await seedDatabase({ forceReseed: true })

      expect(result.seededCounts.users).toBeGreaterThan(0)
      expect(result.seededCounts.workspaces).toBeGreaterThan(0)
      expect(result.seededCounts.projects).toBeGreaterThan(0)
      expect(result.seededCounts.tasks).toBeGreaterThan(0)
      expect(result.seededCounts.integrations).toBeGreaterThan(0)
      expect(result.seededCounts.activityLogs).toBeGreaterThan(0)
    })
  })

  describe('Error Handling', () => {
    it('should handle seeding errors gracefully', async () => {
      const result = await seedDatabase()

      expect(result).toHaveProperty('success')
      expect(result).toHaveProperty('message')
      expect(result).toHaveProperty('seededCounts')
    })
  })

  describe('Reset Functionality', () => {
    it('should not reset in production', async () => {
      process.env.NODE_ENV = 'production'

      await expect(resetDatabase()).rejects.toThrow('production')
    })

    it('should reset database in development', async () => {
      await expect(resetDatabase()).resolves.not.toThrow()
    })
  })
})