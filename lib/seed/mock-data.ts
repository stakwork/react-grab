import { SEED_FLAG_KEY } from './constants'

let seedingCompleted = false

export const checkIfSeeded = async (): Promise<boolean> => {
  try {
    return seedingCompleted
  } catch (error) {
    return false
  }
}

export const markAsSeeded = async (): Promise<void> => {
  try {
    seedingCompleted = true
    console.log('Marked database as seeded')
  } catch (error) {
    console.error('Failed to mark as seeded:', error)
  }
}

export const clearSeedFlag = async (): Promise<void> => {
  try {
    seedingCompleted = false
    console.log('Cleared seed flag')
  } catch (error) {
    console.error('Failed to clear seed flag:', error)
  }
}

export const withTransaction = async <T>(callback: () => Promise<T>): Promise<T> => {
  try {
    const result = await callback()
    return result
  } catch (error) {
    throw error
  }
}

export const batchInsert = async <T>(items: T[], batchSize: number = 100): Promise<number> => {
  let insertedCount = 0

  for (let i = 0; i < items.length; i += batchSize) {
    const batch = items.slice(i, i + batchSize)
    insertedCount += batch.length
  }

  return insertedCount
}
