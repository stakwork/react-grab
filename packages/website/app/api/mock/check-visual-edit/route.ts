import { NextResponse } from "next/server"
import { env } from "../../../../lib/env"

const getCorsHeaders = () => ({
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
})

export const OPTIONS = async () => {
  return NextResponse.json({}, { headers: getCorsHeaders() })
}

export const GET = async () => {
  if (!env.useMocks) {
    return NextResponse.json(
      { error: "Mock endpoints are disabled. Set USE_MOCKS=true to enable." },
      { status: 403, headers: getCorsHeaders() }
    )
  }

  return NextResponse.json(
    { healthy: true },
    { headers: getCorsHeaders() }
  )
}