import { NextRequest, NextResponse } from "next/server"
import { env } from "../../../../lib/env"
import { visualEditMockState } from "../../../../lib/mock-state/visual-edit-mock"

const MAX_INPUT_CHARACTERS = 15000

const getCorsHeaders = () => ({
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization",
})

export const OPTIONS = async () => {
  return NextResponse.json({}, { headers: getCorsHeaders() })
}

export const POST = async (request: NextRequest) => {
  if (!env.useMocks) {
    return NextResponse.json(
      { error: "Mock endpoints are disabled. Set USE_MOCKS=true to enable." },
      { status: 403, headers: getCorsHeaders() }
    )
  }

  try {
    const body = await request.json()
    const messages = body.messages || []

    for (const message of messages) {
      if (message.content.length > MAX_INPUT_CHARACTERS) {
        return NextResponse.json(
          { error: `Message exceeds maximum length of ${MAX_INPUT_CHARACTERS} characters` },
          { status: 400, headers: getCorsHeaders() }
        )
      }
    }

    const lastMessage = messages[messages.length - 1]
    const prompt = lastMessage?.content || ""

    await new Promise((resolve) => setTimeout(resolve, 300 + Math.random() * 200))

    const generatedCode = visualEditMockState.generateCode(prompt)

    return new NextResponse(generatedCode, {
      headers: {
        ...getCorsHeaders(),
        "Content-Type": "text/javascript",
        "Cache-Control": "no-cache, no-store, must-revalidate",
      },
    })
  } catch (error) {
    console.error("Mock visual-edit error:", error)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500, headers: getCorsHeaders() }
    )
  }
}