import { isUsingMocks } from "../../../lib/env";

const getCorsHeaders = () => {
  return {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
  };
};

export const OPTIONS = () => {
  return new Response(null, {
    status: 204,
    headers: getCorsHeaders(),
  });
};

export const GET = () => {
  const corsHeaders = getCorsHeaders();

  if (!isUsingMocks()) {
    return Response.json(
      { status: "disabled", mockMode: false },
      { headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }

  return Response.json(
    {
      status: "ok",
      mockMode: true,
      version: "1.0",
      message: "Mock Cerebras service operational",
    },
    { headers: { ...corsHeaders, "Content-Type": "application/json" } }
  );
};
