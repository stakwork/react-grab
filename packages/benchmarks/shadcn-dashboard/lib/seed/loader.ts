import type {
  ChartDataPoint,
  DashboardCard,
  TableItem,
  User,
} from "@/lib/types"
import { isDevelopment } from "./mock-data"
import {
  generateChartData,
  generateDashboardMetrics,
  generateTableData,
  generateUserData,
} from "./generators"

export const loadTableData = (): TableItem[] => {
  if (isDevelopment()) {
    return generateTableData()
  }
  return []
}

export const loadChartData = (): ChartDataPoint[] => {
  if (isDevelopment()) {
    return generateChartData()
  }
  return []
}

export const loadUserData = (): User => {
  if (isDevelopment()) {
    return generateUserData()
  }
  return {
    name: "User",
    email: "user@example.com",
    avatar: "/avatars/default.jpg",
  }
}

export const loadDashboardMetrics = (): DashboardCard[] => {
  if (isDevelopment()) {
    return generateDashboardMetrics()
  }
  return []
}
