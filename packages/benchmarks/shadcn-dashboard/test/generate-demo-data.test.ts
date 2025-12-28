import { describe, it, expect, beforeEach, afterEach } from "vitest"
import { readFileSync, existsSync, unlinkSync, mkdirSync } from "node:fs"
import { join } from "node:path"
import { execSync } from "node:child_process"

interface DemoDataItem {
  id: number
  header: string
  type: string
  status: string
  target: string
  limit: string
  reviewer: string
}

const SCRIPT_PATH = join(
  __dirname,
  "..",
  "scripts",
  "generate-demo-data.ts",
)
const TEST_OUTPUT_DIR = join(__dirname, "..", "test-output")
const TEST_DATA_PATH = join(TEST_OUTPUT_DIR, "app", "dashboard", "data.json")

describe("generate-demo-data script", () => {
  beforeEach(() => {
    if (existsSync(TEST_OUTPUT_DIR)) {
      execSync(`rm -rf ${TEST_OUTPUT_DIR}`)
    }
    mkdirSync(join(TEST_OUTPUT_DIR, "app", "dashboard"), { recursive: true })
  })

  afterEach(() => {
    if (existsSync(TEST_OUTPUT_DIR)) {
      execSync(`rm -rf ${TEST_OUTPUT_DIR}`)
    }
  })

  const runScript = (itemCount?: number): string => {
    const cwd = TEST_OUTPUT_DIR
    const args = itemCount !== undefined ? ` ${itemCount}` : ""
    try {
      return execSync(`npx tsx ${SCRIPT_PATH}${args}`, {
        cwd,
        encoding: "utf-8",
      })
    } catch (error: unknown) {
      if (error && typeof error === "object" && "stdout" in error) {
        throw new Error((error as { stdout: Buffer }).stdout.toString())
      }
      throw error
    }
  }

  const readGeneratedData = (): DemoDataItem[] => {
    const content = readFileSync(TEST_DATA_PATH, "utf-8")
    return JSON.parse(content)
  }

  it("should generate default 68 items", () => {
    runScript()

    expect(existsSync(TEST_DATA_PATH)).toBe(true)
    const data = readGeneratedData()
    expect(data).toHaveLength(68)
  })

  it("should generate custom number of items", () => {
    runScript(10)

    const data = readGeneratedData()
    expect(data).toHaveLength(10)
  })

  it("should generate data with correct schema", () => {
    runScript(5)

    const data = readGeneratedData()

    data.forEach((item, index) => {
      expect(item).toHaveProperty("id")
      expect(item).toHaveProperty("header")
      expect(item).toHaveProperty("type")
      expect(item).toHaveProperty("status")
      expect(item).toHaveProperty("target")
      expect(item).toHaveProperty("limit")
      expect(item).toHaveProperty("reviewer")

      expect(item.id).toBe(index + 1)
      expect(typeof item.header).toBe("string")
      expect(typeof item.type).toBe("string")
      expect(typeof item.status).toBe("string")
      expect(typeof item.target).toBe("string")
      expect(typeof item.limit).toBe("string")
      expect(typeof item.reviewer).toBe("string")
    })
  })

  it("should generate sequential IDs", () => {
    runScript(20)

    const data = readGeneratedData()
    data.forEach((item, index) => {
      expect(item.id).toBe(index + 1)
    })
  })

  it("should generate valid status values", () => {
    runScript(50)

    const data = readGeneratedData()
    const validStatuses = ["Done", "In Process"]

    data.forEach((item) => {
      expect(validStatuses).toContain(item.status)
    })
  })

  it("should generate numeric target and limit values", () => {
    runScript(30)

    const data = readGeneratedData()

    data.forEach((item) => {
      const target = Number.parseInt(item.target, 10)
      const limit = Number.parseInt(item.limit, 10)

      expect(Number.isNaN(target)).toBe(false)
      expect(Number.isNaN(limit)).toBe(false)
      expect(target).toBeGreaterThanOrEqual(0)
      expect(target).toBeLessThanOrEqual(31)
      expect(limit).toBeGreaterThanOrEqual(0)
      expect(limit).toBeLessThanOrEqual(40)
    })
  })

  it("should generate non-empty string fields", () => {
    runScript(10)

    const data = readGeneratedData()

    data.forEach((item) => {
      expect(item.header.length).toBeGreaterThan(0)
      expect(item.type.length).toBeGreaterThan(0)
      expect(item.status.length).toBeGreaterThan(0)
      expect(item.reviewer.length).toBeGreaterThan(0)
    })
  })

  it("should be idempotent - can be run multiple times", () => {
    runScript(15)
    const firstRun = readGeneratedData()
    expect(firstRun).toHaveLength(15)

    runScript(25)
    const secondRun = readGeneratedData()
    expect(secondRun).toHaveLength(25)
  })

  it("should use randomized values across multiple runs", () => {
    runScript(100)
    const firstRun = readGeneratedData()

    unlinkSync(TEST_DATA_PATH)

    runScript(100)
    const secondRun = readGeneratedData()

    expect(firstRun).toHaveLength(secondRun.length)

    const firstHeaders = firstRun.map((innerItem) => innerItem.header).join(",")
    const secondHeaders = secondRun
      .map((innerItem) => innerItem.header)
      .join(",")

    expect(firstHeaders).not.toBe(secondHeaders)
  })

  it("should format JSON output with proper indentation", () => {
    runScript(5)

    const rawContent = readFileSync(TEST_DATA_PATH, "utf-8")

    expect(rawContent).toContain("\n")
    expect(rawContent).toMatch(/\[\n\s+{/)
    expect(rawContent.endsWith("\n")).toBe(true)
  })

  it("should reject invalid item count", () => {
    expect(() => {
      execSync(`npx tsx ${SCRIPT_PATH} -5`, {
        cwd: TEST_OUTPUT_DIR,
        encoding: "utf-8",
      })
    }).toThrow()
  })

  it("should reject non-numeric item count", () => {
    expect(() => {
      execSync(`npx tsx ${SCRIPT_PATH} abc`, {
        cwd: TEST_OUTPUT_DIR,
        encoding: "utf-8",
      })
    }).toThrow()
  })

  it("should generate single item when count is 1", () => {
    runScript(1)

    const data = readGeneratedData()
    expect(data).toHaveLength(1)
    expect(data[0].id).toBe(1)
  })

  it("should handle large counts", () => {
    runScript(500)

    const data = readGeneratedData()
    expect(data).toHaveLength(500)
    expect(data[0].id).toBe(1)
    expect(data[499].id).toBe(500)
  })
})
