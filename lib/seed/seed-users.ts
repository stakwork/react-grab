import { MOCK_USERS, generateTimestamp, generateId } from './constants'
import { checkIfSeeded, withTransaction } from './mock-data'
import type { SeedOptions, MockUser } from './types'
import { UserStatus } from './types'

export const seedUsers = async (options: SeedOptions = {}): Promise<number> => {
  if (!options.skipIdempotencyCheck) {
    const isSeeded = await checkIfSeeded()
    if (isSeeded && !options.forceReseed) {
      console.log('Users already seeded, skipping...')
      return 0
    }
  }

  return withTransaction(async () => {
    const users: MockUser[] = MOCK_USERS.map((userData, index) => ({
      id: generateId(),
      ...userData,
      createdAt: generateTimestamp(30 - index * 5),
      lastLoginAt: userData.status === UserStatus.ACTIVE ? generateTimestamp(index) : null,
    }))

    console.log(`Inserting ${users.length} users...`)

    return users.length
  })
}
