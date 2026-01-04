import { isMockMode } from "@/lib/env";
import {
  generateMockResponse,
  storeMockRequest,
} from "@/lib/mock-cerebras-state";

interface ConversationMessage {
  role: "user" | "assistant";
  content: string;
}

const getCorsHeaders = () => {
  return {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
  };
};

export const OPTIONS = () => {
  const corsHeaders = getCorsHeaders();
  return new Response(null, { status: 204, headers: corsHeaders });
};

export const POST = async (request: Request) => {
  const corsHeaders = getCorsHeaders();

  if (!isMockMode()) {
    return new Response(
      JSON.stringify({
        error: "Mock endpoint not available outside mock mode",
      }),
      {
        status: 403,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      },
    );
  }

  let body: { messages: ConversationMessage[] };
  try {
    body = await request.json();
  } catch {
    return new Response(JSON.stringify({ error: "Invalid JSON" }), {
      status: 400,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }

  const { messages } = body;

  if (!messages || messages.length === 0) {
    return new Response(
      JSON.stringify({ error: "messages array is required" }),
      {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      },
    );
  }

  const requestId = `mock-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
  storeMockRequest(requestId, messages);

  const mockCode = generateMockResponse(messages);

  await new Promise((resolve) => setTimeout(resolve, 100));

  return new Response(mockCode, {
    headers: {
      ...corsHeaders,
      "Content-Type": "text/javascript",
      "Cache-Control": "no-cache, no-store, must-revalidate",
    },
  });
};