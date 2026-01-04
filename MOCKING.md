# Mock Mode Documentation

This document explains how to use mock mode for local development and testing of React Grab's Visual Edit feature.

## Overview

Mock mode enables local development and E2E testing without requiring external API dependencies like the Cerebras AI API. When enabled, all requests to external services are intercepted and handled by local mock endpoints that return pattern-based responses.

## Setup

### 1. Enable Mock Mode

Create a `.env.local` file in `packages/website/` (or copy from `.env.local.example`):

```bash
USE_MOCKS=true
```

### 2. Start Development Server

```bash
nr dev
```

The development server will automatically detect mock mode and route all external API requests to mock endpoints.

## How It Works

### Mock Endpoint

When mock mode is enabled, the `/api/mock/cerebras` endpoint becomes available. This endpoint:

1. Only responds when `USE_MOCKS=true`
2. Returns a `403 Forbidden` error when accessed outside mock mode
3. Generates pattern-based JavaScript code matching the real Cerebras API format
4. Simulates a 100ms delay for realistic behavior

### Pattern-Based Code Generation

The mock endpoint recognizes keywords in user requests and generates appropriate DOM manipulation code:

| Pattern | Keywords | Generated Code |
|---------|----------|----------------|
| Text Change | text, content | Changes element text content |
| Class Modification | class, style | Adds CSS classes |
| Hide Element | hide, remove | Hides element via display:none |
| Color Change | color, background, bg | Modifies element colors |
| Animation | animate, animation, fade, slide | Adds CSS animations |
| Default | (other) | Sets data attribute |

### Visual Edit Endpoint Integration

The `/api/visual-edit` endpoint automatically detects mock mode:

```typescript
if (isMockMode()) {
  // Route to mock endpoint
  const mockResponse = await fetch("/api/mock/cerebras", {
    method: "POST",
    body: JSON.stringify({ messages }),
  });
} else {
  // Use real Cerebras API
  const result = await generateText({
    model: "cerebras/glm-4.6",
    system: SYSTEM_PROMPT,
    messages,
  });
}
```

### Health Check

The `/api/check-visual-edit` endpoint reports mock mode status:

```json
{
  "healthy": true,
  "mockMode": true
}
```

## Disabling Mock Mode

To disable mock mode and use real external services:

1. Set `USE_MOCKS=false` in `.env.local` (or remove the variable)
2. Restart the development server
3. Configure required API keys for external services

## Testing

### Manual Testing

1. Enable mock mode: `USE_MOCKS=true`
2. Start dev server: `nr dev`
3. Test direct mock endpoint:
   ```bash
   curl -X POST http://localhost:3000/api/mock/cerebras \
     -H "Content-Type: application/json" \
     -d '{"messages": [{"role": "user", "content": "change text to loading"}]}'
   ```
4. Test via visual-edit endpoint:
   ```bash
   curl -X POST http://localhost:3000/api/visual-edit \
     -H "Content-Type: application/json" \
     -d '{"messages": [{"role": "user", "content": "add animation"}]}'
   ```
5. Check mock status:
   ```bash
   curl http://localhost:3000/api/check-visual-edit
   ```

### E2E Testing

Mock mode is automatically enabled in E2E test environments. Playwright tests will use mock endpoints by default.

## Production Safety

Mock mode is designed to NEVER be available in production:

1. The `/api/mock/cerebras` endpoint returns `403 Forbidden` when `USE_MOCKS=false`
2. Environment variables should never set `USE_MOCKS=true` in production
3. The `isMockMode()` function checks environment variables at runtime

## Troubleshooting

### Mock endpoint returns 403

Ensure `USE_MOCKS=true` is set in `.env.local` and restart the dev server.

### Mock responses don't match expected patterns

Check the mock state manager in `lib/mock-cerebras-state.ts` and verify keyword matching logic.

### Real API still being called

Verify that `isMockMode()` returns `true` and check console logs for the mock mode status.

## Implementation Details

### Files

- `lib/env.ts` - Global mock toggle and service resolution
- `lib/mock-cerebras-state.ts` - Singleton in-memory state manager
- `app/api/mock/cerebras/route.ts` - Mock endpoint implementation
- `app/api/visual-edit/route.ts` - Updated to support mock mode
- `app/api/check-visual-edit/route.ts` - Reports mock status

### State Management

Mock state is maintained in-memory using a singleton pattern. Request history is stored in a `Map` structure and can be accessed via:

```typescript
import { getMockRequestHistory, clearMockState } from "@/lib/mock-cerebras-state";

const history = getMockRequestHistory();
clearMockState();
```