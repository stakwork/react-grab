import { faker } from "@faker-js/faker"

export const isDevelopment = () => {
  return (
    process.env.NODE_ENV === "development" || process.env.NODE_ENV === "test"
  )
}

export const SEED_VALUE = 12345

export const initializeSeed = () => {
  faker.seed(SEED_VALUE)
}
