import { NextRequest, NextResponse } from "next/server";
import { getBackendApiBaseUrl } from "@/lib/config/api";

async function forwardBackendResponse(upstream: Response): Promise<NextResponse> {
  const body = await upstream.text();
  return new NextResponse(body, {
    status: upstream.status,
    headers: {
      "Content-Type":
        upstream.headers.get("Content-Type") ?? "application/json; charset=utf-8",
    },
  });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.text();
    const upstream = await fetch(`${getBackendApiBaseUrl()}/support/tickets`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body,
      cache: "no-store",
    });
    return forwardBackendResponse(upstream);
  } catch {
    return NextResponse.json(
      { message: "Could not reach support service. Please try again." },
      { status: 502 }
    );
  }
}
