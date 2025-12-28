import { writeFileSync } from "node:fs"
import { join } from "node:path"

interface DemoDataItem {
  id: number
  header: string
  type: string
  status: string
  target: string
  limit: string
  reviewer: string
}

const HEADERS = [
  "Executive Summary",
  "Introduction",
  "Background",
  "Methodology",
  "Findings",
  "Analysis",
  "Recommendations",
  "Conclusion",
  "Appendix A",
  "Appendix B",
  "References",
  "Glossary",
  "Index",
  "Abstract",
  "Literature Review",
  "Data Collection",
  "Results",
  "Discussion",
  "Limitations",
  "Future Work",
  "Acknowledgments",
  "Table of Figures",
  "List of Tables",
  "Abbreviations",
  "Technical Specifications",
  "Implementation Details",
  "Testing Procedures",
  "Risk Assessment",
  "Budget Overview",
  "Timeline",
]

const TYPES = [
  "Cover page",
  "Table of contents",
  "Narrative",
  "Technical content",
  "Plain language",
  "Legal",
  "Visual",
  "Financial",
  "Research",
  "Planning",
]

const STATUSES = ["Done", "In Process"]

const REVIEWERS = [
  "Eddie Lake",
  "Jamik Tashpulatov",
  "Maya Johnson",
  "Carlos Rodriguez",
  "Sarah Chen",
  "Raj Patel",
  "Leila Ahmadi",
  "Thomas Wilson",
  "Sophia Martinez",
  "Alex Thompson",
  "Nina Patel",
  "David Kim",
  "Maria Garcia",
  "James Wilson",
  "Priya Singh",
  "Michael Chen",
  "Lisa Wong",
  "Emma Davis",
  "Daniel Park",
  "Sarah Johnson",
  "Assign reviewer",
]

const randomItem = <T>(array: T[]): T =>
  array[Math.floor(Math.random() * array.length)]

const randomNumber = (min: number, max: number): string =>
  Math.floor(Math.random() * (max - min + 1) + min).toString()

const generateDemoData = (count: number): DemoDataItem[] => {
  const data: DemoDataItem[] = []

  for (let index = 0; index < count; index++) {
    data.push({
      id: index + 1,
      header: randomItem(HEADERS),
      type: randomItem(TYPES),
      status: randomItem(STATUSES),
      target: randomNumber(0, 31),
      limit: randomNumber(0, 40),
      reviewer: randomItem(REVIEWERS),
    })
  }

  return data
}

const main = () => {
  const itemCount = Number.parseInt(process.argv[2] || "68", 10)

  if (Number.isNaN(itemCount) || itemCount < 1) {
    console.error("Error: Item count must be a positive number")
    process.exit(1)
  }

  const demoData = generateDemoData(itemCount)
  const outputPath = join(
    process.cwd(),
    "app",
    "dashboard",
    "data.json",
  )

  try {
    writeFileSync(outputPath, JSON.stringify(demoData, null, 2) + "\n")
    console.log(`Successfully generated ${itemCount} demo items`)
    console.log(`Output written to: ${outputPath}`)
  } catch (error) {
    console.error("Error writing demo data:", error)
    process.exit(1)
  }
}

main()