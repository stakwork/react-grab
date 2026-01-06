import { faker } from "@faker-js/faker"
import type {
  ChartDataPoint,
  DashboardCard,
  TableItem,
  User,
} from "@/lib/types"
import { DocumentType, Status } from "@/lib/types"
import { initializeSeed } from "./mock-data"

let cachedReviewersPool: string[] | null = null

const getReviewersPool = (): string[] => {
  if (cachedReviewersPool === null) {
    initializeSeed()
    cachedReviewersPool = []
    for (let index = 0; index < 15; index++) {
      cachedReviewersPool.push(faker.person.fullName())
    }
  }
  return cachedReviewersPool
}

const getWeightedStatus = (): string => {
  const random = Math.random()
  if (random < 0.6) return Status.Done
  if (random < 0.85) return Status.InProcess
  if (random < 0.95) return Status.Queued
  return Status.NotStarted
}

const getWeightedDocumentType = (): string => {
  const random = Math.random()
  if (random < 0.35) return DocumentType.Narrative
  if (random < 0.6) return DocumentType.TechnicalContent
  if (random < 0.7) return DocumentType.Research
  if (random < 0.8) return DocumentType.Planning
  if (random < 0.85) return DocumentType.Legal
  if (random < 0.9) return DocumentType.Financial
  if (random < 0.93) return DocumentType.Visual
  if (random < 0.96) return DocumentType.PlainLanguage
  if (random < 0.98) return DocumentType.CoverPage
  return DocumentType.TableOfContents
}

export const generateTableData = (): TableItem[] => {
  initializeSeed()
  const items: TableItem[] = []

  const headers = [
    "Executive Summary",
    "Technical Approach",
    "Design Overview",
    "Capabilities Assessment",
    "System Integration",
    "Innovation Strategy",
    "Past Performance",
    "Customer Feedback",
    "Implementation Plan",
    "Security Measures",
    "Scalability Analysis",
    "Cost-Benefit Analysis",
    "User Training",
    "Future Roadmap",
    "Architecture Overview",
    "Risk Management",
    "Compliance Documentation",
    "API Documentation",
    "UI Mockups",
    "Database Schema",
    "Testing Methodology",
    "Deployment Strategy",
    "Budget Breakdown",
    "Market Analysis",
    "Competitor Comparison",
    "Maintenance Plan",
    "User Personas",
    "Accessibility Standards",
    "Performance Metrics",
    "Disaster Recovery",
    "Third-party Integrations",
    "User Feedback Summary",
    "Localization Strategy",
    "Mobile Compatibility",
    "Data Migration",
    "Quality Assurance",
    "Stakeholder Analysis",
    "Environmental Impact",
    "Intellectual Property",
    "Customer Support",
    "Version Control",
    "CI/CD Pipeline",
    "Regulatory Compliance",
    "Authentication System",
    "Analytics Framework",
    "Cloud Infrastructure",
    "Network Security",
    "Project Timeline",
    "Resource Allocation",
    "Team Structure",
    "Communication Protocols",
    "Success Metrics",
    "Internationalization",
    "Backup Procedures",
    "Monitoring System",
    "Code Review Guidelines",
    "Documentation Standards",
    "Release Management",
    "Feature Prioritization",
    "Technical Debt",
    "Capacity Planning",
  ]

  const reviewersPool = getReviewersPool()
  
  for (let index = 0; index < 60; index++) {
    const shouldAssignReviewer = Math.random() > 0.15
    const reviewer = shouldAssignReviewer
      ? reviewersPool[Math.floor(Math.random() * reviewersPool.length)]
      : "Assign reviewer"

    items.push({
      id: index + 1,
      header: headers[index % headers.length],
      type: getWeightedDocumentType(),
      status: getWeightedStatus(),
      target: String(Math.floor(Math.random() * 35) + 1),
      limit: String(Math.floor(Math.random() * 40) + 1),
      reviewer,
    })
  }

  return items
}

export const generateChartData = (): ChartDataPoint[] => {
  initializeSeed()
  const data: ChartDataPoint[] = []
  const baseDate = new Date("2024-04-01")

  for (let dayOffset = 0; dayOffset < 90; dayOffset++) {
    const currentDate = new Date(baseDate)
    currentDate.setDate(currentDate.getDate() + dayOffset)

    const dateString = currentDate.toISOString().split("T")[0]
    const dayOfWeek = currentDate.getDay()
    const isWeekend = dayOfWeek === 0 || dayOfWeek === 6

    const baseDesktop = 250
    const baseMobile = 220

    const trendMultiplier = 1 + dayOffset * 0.003
    const weekendMultiplier = isWeekend ? 0.6 : 1
    const randomVariation = 0.7 + Math.random() * 0.6

    const desktop = Math.floor(
      baseDesktop * trendMultiplier * weekendMultiplier * randomVariation
    )
    const mobile = Math.floor(
      baseMobile * trendMultiplier * weekendMultiplier * randomVariation
    )

    data.push({
      date: dateString,
      desktop,
      mobile,
    })
  }

  return data
}

export const generateUserData = (): User => {
  initializeSeed()
  const firstName = faker.person.firstName()
  const lastName = faker.person.lastName()
  const fullName = `${firstName} ${lastName}`
  const email = faker.internet
    .email({ firstName, lastName })
    .toLowerCase()
  const avatar = `/avatars/${firstName.toLowerCase()}.jpg`

  return {
    name: fullName,
    email,
    avatar,
  }
}

export const generateDashboardMetrics = (): DashboardCard[] => {
  initializeSeed()

  return [
    {
      title: "Total Revenue",
      value: "$1,250.00",
      trend: {
        direction: "up",
        percentage: "+12.5%",
      },
      description: "Trending up this month",
      footer: "Visitors for the last 6 months",
    },
    {
      title: "New Customers",
      value: "1,234",
      trend: {
        direction: "down",
        percentage: "-20%",
      },
      description: "Down 20% this period",
      footer: "Acquisition needs attention",
    },
    {
      title: "Active Accounts",
      value: "45,678",
      trend: {
        direction: "up",
        percentage: "+12.5%",
      },
      description: "Strong user retention",
      footer: "Engagement exceed targets",
    },
    {
      title: "Growth Rate",
      value: "4.5%",
      trend: {
        direction: "up",
        percentage: "+4.5%",
      },
      description: "Steady performance increase",
      footer: "Meets growth projections",
    },
  ]
}
