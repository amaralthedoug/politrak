import { NextResponse } from "next/server";
import { MOCK_TRENDS } from "@/lib/mock-data";

export async function GET() {
  return NextResponse.json(
    { trends: MOCK_TRENDS },
    {
      headers: {
        "X-RateLimit-Limit": "60",
        "X-RateLimit-Remaining": "59",
        "Cache-Control": "public, max-age=300",
      },
    }
  );
}
