import { isUsingMocks } from "../../../../lib/env";
import { generateCodeFromPrompt } from "../../../../lib/generator";

interface MockCerebrasRequest {
  messages: Array<{ role: string; content: string }>;
}

const getCorsHeaders = () => {
  return {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
  };
};

export const OPTIONS = () => {
  return new Response(null, {
    status: 204,
    headers: getCorsHeaders(),
  });
};

export const POST = async (request: Request) => {
  if (!isUsingMocks()) {
    return Response.json(
      { error: "Mock endpoint is disabled. Set USE_MOCKS=true to enable." },
      { status: 404, headers: getCorsHeaders() }
    );
  }

  try {
    const body = (await request.json()) as MockCerebrasRequest;
    const userMessage = body.messages.find(
      (message) => message.role === "user"
    );

    if (!userMessage) {
      return Response.json(
        { error: "No user message found in request" },
        { status: 400, headers: getCorsHeaders() }
      );
    }

    const generatedCode = generateCodeFromPrompt(userMessage.content);

    return new Response(generatedCode, {
      status: 200,
      headers: {
        ...getCorsHeaders(),
        "Content-Type": "text/javascript",
      },
    });
  } catch (error) {
    return Response.json(
      {
        error: "Failed to process mock request",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500, headers: getCorsHeaders() }
    );
  }
};
