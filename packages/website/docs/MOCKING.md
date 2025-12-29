# Cerebras AI API Mocking System

Comprehensive mock implementation for the Cerebras AI API used by the `/api/visual-edit` endpoint. This system enables local development, testing, and CI/CD workflows without requiring real API keys or incurring API costs.

## Architecture

### Overview

The mocking system provides a toggleable, pattern-matched code generation service that intercepts requests to the Cerebras AI API when enabled. It consists of:

- **Centralized Configuration** (`lib/env.ts`) - Environment variable management & mock toggle
- **Code Generator** (`lib/generator.ts`) - Keyword-based DOM manipulation templates
- **Mock Endpoint** (`/api/mock/cerebras`) - Pattern-matched JavaScript code responses
- **Health Checks** - Service status & mock mode verification

### Flow Diagram

```
User Request → /api/visual-edit
                    ↓
            [Check USE_MOCKS]
                    ↓
        ┌───────────┴───────────┐
        ↓                       ↓
    USE_MOCKS=true        USE_MOCKS=false
        ↓                       ↓
    /api/mock/cerebras    Cerebras AI API
        ↓                       ↓
    generator.ts          Vercel AI SDK
        ↓                       ↓
    JavaScript Code       JavaScript Code
        ↓                       ↓
        └───────────┬───────────┘
                    ↓
              Response to User
```

## Environment Setup

### Environment Variables

Create or update `.env.local` with the following variables:

```bash
# Enable mock mode (default: false)
USE_MOCKS=true

# Real Cerebras API key (only required when USE_MOCKS=false)
CEREBRAS_API_KEY=your_api_key_here

# Optional: Override default Cerebras base URL
CEREBRAS_BASE_URL=https://api.cerebras.ai/v1

# Optional: Override default mock endpoint URL
MOCK_CEREBRAS_URL=http://localhost:3000/api/mock/cerebras
```

### Configuration Files

**`.env.example`** - Template for required environment variables
**`.env.local`** - Local development configuration (gitignored)

## Local Development

### Running with Mocks

1. Set `USE_MOCKS=true` in `.env.local`
2. Start the development server:
   ```bash
   nr dev
   ```
3. Verify mock mode is enabled:
   ```bash
   curl http://localhost:3000/api/check-mock-cerebras
   curl http://localhost:3000/api/check-visual-edit
   ```

### Running with Real API

1. Set `USE_MOCKS=false` in `.env.local`
2. Set `CEREBRAS_API_KEY=your_key` in `.env.local`
3. Start the development server
4. Requests will route to the real Cerebras AI API

## CI/CD Integration

### GitHub Actions Example

```yaml
name: Test Visual Edit Endpoint

on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: "20"
      - run: npm install
      - run: |
          echo "USE_MOCKS=true" > .env.local
          npm run dev &
          sleep 5
          npm run test:mock
```

### Benefits

- **No API Keys Required** - CI runs without managing secrets
- **Deterministic** - Same prompts always return same code
- **Fast** - No network latency to external APIs
- **Cost-Free** - No API usage charges during testing

## Testing

### Running the Test Script

The test script validates mock endpoint behavior for multiple prompt patterns:

```bash
nr test:mock
```

### Test Cases Covered

- Hide element → `element.style.display = "none"`
- Show element → `element.style.display = "block"`
- Change text → `element.textContent = "value"`
- Change color → `element.style.color = "#color"`
- Add class → `element.classList.add("className")`
- Remove class → `element.classList.remove("className")`
- Toggle class → `element.classList.toggle("className")`
- Change opacity → `element.style.opacity = "value"`

### Manual Testing

Test the mock endpoint directly:

```bash
curl -X POST http://localhost:3000/api/mock/cerebras \
  -H "Content-Type: application/json" \
  -d '{"messages":[{"role":"user","content":"hide this element"}]}'
```

Expected response:

```javascript
element.style.display = "none";
```

## Code Generator

### Pattern Matching Logic

The code generator (`lib/generator.ts`) uses keyword-based pattern matching:

1. Convert user prompt to lowercase
2. Search for matching keywords in template list
3. Extract parameters (colors, class names, values) using regex
4. Generate JavaScript code from template
5. Return deterministic code string

### Available Templates

| Keywords | Generated Code | Example Prompt |
|----------|----------------|----------------|
| `hide`, `hidden`, `invisible` | `element.style.display = "none"` | "hide this element" |
| `show`, `visible`, `display` | `element.style.display = "block"` | "show this element" |
| `text`, `content`, `change text` | `element.textContent = "value"` | 'change text to "Hello"' |
| `color`, `text color` | `element.style.color = "#color"` | "change color to red" |
| `background`, `bg color` | `element.style.backgroundColor = "#color"` | "background color #ff0000" |
| `add class`, `apply class` | `element.classList.add("className")` | 'add class "active"' |
| `remove class` | `element.classList.remove("className")` | 'remove class "active"' |
| `toggle class` | `element.classList.toggle("className")` | 'toggle class "active"' |
| `opacity` | `element.style.opacity = "value"` | "change opacity to 0.5" |
| `width` | `element.style.width = "value"` | "width 100px" |
| `height` | `element.style.height = "value"` | "height 50%" |
| `padding` | `element.style.padding = "value"` | "padding 10px" |
| `margin` | `element.style.margin = "value"` | "margin 20px" |
| `border` | `element.style.border = "value"` | "border 1px solid black" |

### Extending Templates

To add new templates, edit `lib/generator.ts`:

```typescript
{
  keywords: ["your", "keywords"],
  generate: (prompt) => {
    // Extract parameters from prompt
    const value = extractValue(prompt);
    return `element.property = "${value}";`;
  },
}
```

## Health Check Endpoints

### Check Visual Edit Endpoint

```bash
GET /api/check-visual-edit
```

Response:

```json
{
  "healthy": true,
  "mockMode": true
}
```

### Check Mock Cerebras Endpoint

```bash
GET /api/check-mock-cerebras
```

Response when `USE_MOCKS=true`:

```json
{
  "status": "ok",
  "mockMode": true,
  "version": "1.0",
  "message": "Mock Cerebras service operational"
}
```

Response when `USE_MOCKS=false`:

```json
{
  "status": "disabled",
  "mockMode": false
}
```

## Troubleshooting

### Mock Endpoint Returns 404

**Problem**: Mock endpoint is returning 404 or "disabled" error.

**Solution**: Verify `USE_MOCKS=true` is set in `.env.local` and restart the development server.

### Test Script Fails

**Problem**: Test script shows failures for pattern matching.

**Solution**:
1. Verify development server is running on port 3000
2. Check `USE_MOCKS=true` in environment
3. Ensure no firewall blocking localhost:3000
4. Review test output for specific pattern mismatches

### Real API Still Being Called

**Problem**: API usage charges appear when expecting mock mode.

**Solution**:
1. Check `.env.local` has `USE_MOCKS=true`
2. Restart the development server after changing environment variables
3. Verify mock mode via health check endpoint
4. Check server logs for mock routing confirmation

### Generated Code Not Matching Expectations

**Problem**: Mock returns generic fallback code instead of expected pattern.

**Solution**:
1. Review prompt for matching keywords (see Available Templates table)
2. Check `lib/generator.ts` for keyword list
3. Add new template if pattern is missing
4. Ensure prompt is clear & descriptive

## Migration Guide

### Existing Code Compatibility

The mocking system is **fully backward compatible**. When `USE_MOCKS=false`:

- All requests route to real Cerebras AI API
- No changes to request/response format
- Existing CORS headers preserved
- Error handling unchanged
- Message truncation logic maintained

### Gradual Adoption

You can enable mocks per environment:

- **Local Development**: `USE_MOCKS=true` in `.env.local`
- **CI/CD**: `USE_MOCKS=true` in workflow environment
- **Staging**: `USE_MOCKS=false` with real API key
- **Production**: `USE_MOCKS=false` with real API key

## API Reference

### lib/env.ts

```typescript
export const isUsingMocks = (): boolean;
export const getCerebrasApiKey = (): string | undefined;
export const getCerebrasBaseUrl = (): string | undefined;
export const getMockCerebrasUrl = (): string;
export const getVisualEditConfig = (): VisualEditConfig;
```

### lib/generator.ts

```typescript
export const generateCodeFromPrompt = (prompt: string): string;
```

### /api/mock/cerebras

**Method**: POST

**Request**:

```json
{
  "messages": [
    { "role": "user", "content": "hide this element" }
  ]
}
```

**Response**: `text/javascript`

```javascript
element.style.display = "none";
```

## Best Practices

1. **Always verify mock mode** via health check before debugging API issues
2. **Use descriptive prompts** that include clear keywords from template list
3. **Test both mock & real modes** in staging before production deployment
4. **Keep templates simple** - mock is for development, not production accuracy
5. **Document new patterns** when extending the generator
6. **Run test script** after modifying generator.ts

## Support

For issues or questions:

1. Check this documentation first
2. Review health check endpoints for service status
3. Inspect server logs for routing/mock behavior
4. Review `lib/generator.ts` for available patterns
5. Open an issue with reproduction steps