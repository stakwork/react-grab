export enum DocumentType {
  CoverPage = "Cover page",
  TableOfContents = "Table of contents",
  Narrative = "Narrative",
  TechnicalContent = "Technical content",
  Legal = "Legal",
  Financial = "Financial",
  Research = "Research",
  Planning = "Planning",
  Visual = "Visual",
  PlainLanguage = "Plain language",
}

export enum Status {
  InProcess = "In Process",
  Done = "Done",
  NotStarted = "Not Started",
  Queued = "Queued",
}

export interface TableItem {
  id: number
  header: string
  type: string
  status: string
  target: string
  limit: string
  reviewer: string
}

export interface User {
  name: string
  email: string
  avatar: string
}

export interface ChartDataPoint {
  date: string
  desktop: number
  mobile: number
}

export interface DashboardCard {
  title: string
  value: string
  trend: {
    direction: "up" | "down"
    percentage: string
  }
  description: string
  footer: string
}
