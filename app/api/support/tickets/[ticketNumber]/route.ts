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

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ ticketNumber: string }> }
) {
  const { ticketNumber } = await context.params;
  const email = request.nextUrl.searchParams.get("email");

  if (!email?.trim()) {
    return NextResponse.json({ message: "email is required" }, { status: 400 });
  }

  try {
    const params = new URLSearchParams({ email: email.trim() });
    const upstream = await fetch(
      `${getBackendApiBaseUrl()}/support/tickets/${encodeURIComponent(ticketNumber.trim())}?${params.toString()}`,
      { method: "GET", cache: "no-store" }
    );
    return forwardBackendResponse(upstream);
  } catch {
    return NextResponse.json(
      { message: "Could not reach support service. Please try again." },
      { status: 502 }
    );
  }
}
