# Mock Seed Data System

Dynamic, deterministic mock data generation for the shadcn dashboard demo.

## Overview

This system replaces static hardcoded data with realistic, generated mock data in development environments while ensuring production builds use minimal or empty data.

## Key Features

- **Deterministic Seeding**: Same seed value produces identical data across runs
- **Environment-Based Loading**: Full data in development, minimal/empty in production
- **TypeScript Type Safety**: Strict interfaces for all entities
- **Realistic Data**: Weighted distributions for statuses, types, and trends
- **Easy Extension**: Add new generators following existing patterns

## Architecture

```
lib/
├── types.ts              # TypeScript interfaces & enums
└── seed/
    ├── mock-data.ts      # Environment detection & seed initialization
    ├── generators.ts     # Data generation functions
    ├── loader.ts         # Environment-based data loaders
    └── README.md         # This file
```

## Usage

### Loading Data in Components

Import the appropriate loader function:

```typescript
import { loadTableData, loadUserData, loadChartData, loadDashboardMetrics } from "@/lib/seed/loader"

// In component
const tableData = loadTableData()        // Returns TableItem[]
const userData = loadUserData()          // Returns User
const chartData = loadChartData()        // Returns ChartDataPoint[]
const metrics = loadDashboardMetrics()   // Returns DashboardCard[]
```

### Available Loaders

- `loadTableData()` - 60 table items with reviewers, statuses, document types
- `loadChartData()` - 90 days of desktop/mobile visitor data with trends
- `loadUserData()` - User profile with name, email, avatar
- `loadDashboardMetrics()` - 4 dashboard metric cards with trends

## Data Specifications

### Table Items
- **Count**: 60 items
- **Reviewers Pool**: 15 unique names (85% assigned, 15% "Assign reviewer")
- **Status Distribution**: 60% Done, 25% In Process, 10% Queued, 5% Not Started
- **Type Distribution**: 35% Narrative, 25% Technical, 10% Research, 10% Planning, 20% other types

### Chart Data
- **Count**: 90 days (2024-04-01 to 2024-06-30)
- **Metrics**: Desktop and mobile visitor counts
- **Patterns**: Upward trend, weekend dips, realistic variation

### User Data
- Realistic name, email (lowercase), avatar path

### Dashboard Metrics
- 4 cards: Revenue, Customers, Accounts, Growth Rate
- Mixed trend directions (up/down)
- Realistic values and descriptions

## Extending the System

### Adding a New Generator

1. **Define types** in `lib/types.ts`:
```typescript
export interface NewEntity {
  id: number
  name: string
}
```

2. **Create generator** in `lib/seed/generators.ts`:
```typescript
export const generateNewEntity = (): NewEntity[] => {
  initializeSeed()
  const items: NewEntity[] = []
  
  for (let index = 0; index < 10; index++) {
    items.push({
      id: index + 1,
      name: faker.company.name(),
    })
  }
  
  return items
}
```

3. **Add loader** in `lib/seed/loader.ts`:
```typescript
export const loadNewEntity = (): NewEntity[] => {
  if (isDevelopment()) {
    return generateNewEntity()
  }
  return []
}
```

4. **Use in component**:
```typescript
import { loadNewEntity } from "@/lib/seed/loader"

const data = loadNewEntity()
```

## Seed Control

### Change Seed Value

Edit `SEED_VALUE` in `lib/seed/mock-data.ts`:

```typescript
export const SEED_VALUE = 12345  // Change to any number
```

Same seed = same data across all runs (deterministic).

### Environment Detection

The system checks `process.env.NODE_ENV`:

- `development` or `test` → Full generated data
- `production` → Minimal/empty data

Override by modifying `isDevelopment()` in `lib/seed/mock-data.ts`.

## Best Practices

1. **Always initialize seed** in generators: Call `initializeSeed()` at start
2. **Use weighted distributions** for realistic variety
3. **Provide fallback data** for production environments
4. **Keep generators pure** - no side effects, same input = same output
5. **Document new generators** in this README

## Testing

Verify determinism:
```bash
# Run dev server twice, check data is identical
nr dev
```

Verify production fallback:
```bash
# Build and check no mock data exposed
nr build
nr start
```

## Troubleshooting

**Data not showing in development:**
- Check `NODE_ENV` is set to `development`
- Verify loader imports are correct
- Check browser console for errors

**Data showing in production:**
- Verify build ran with `NODE_ENV=production`
- Check `isDevelopment()` logic
- Review loader conditionals

**Data changes on refresh:**
- Verify `initializeSeed()` is called in generator
- Check `SEED_VALUE` is consistent

## Dependencies

- `@faker-js/faker@^9.3.0` - Mock data generation library
- TypeScript 5+ - Type safety and interfaces
- Next.js 16+ - Build and environment variables
