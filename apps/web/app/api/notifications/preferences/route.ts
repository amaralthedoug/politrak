import { NextRequest, NextResponse } from "next/server";
import { MOCK_NOTIFICATION_PREFERENCES } from "@/lib/mock-data";

export async function GET() {
  return NextResponse.json(MOCK_NOTIFICATION_PREFERENCES);
}

export async function PUT(request: NextRequest) {
  const body = await request.json();

  const updated = {
    ...MOCK_NOTIFICATION_PREFERENCES,
    ...body,
    userId: MOCK_NOTIFICATION_PREFERENCES.userId, // never overwrite userId
  };

  return NextResponse.json(updated);
}
