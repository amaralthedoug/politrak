import { NextRequest, NextResponse } from "next/server";
import { MOCK_NOTIFICATIONS } from "@/lib/mock-data";

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const unreadOnly = searchParams.get("unreadOnly") === "true";
  const limit = Math.min(parseInt(searchParams.get("limit") || "20"), 50);

  let notifications = [...MOCK_NOTIFICATIONS];

  if (unreadOnly) {
    notifications = notifications.filter((n) => n.readAt === null);
  }

  // Sort by createdAt desc
  notifications.sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );

  const unreadCount = MOCK_NOTIFICATIONS.filter((n) => n.readAt === null).length;

  return NextResponse.json({
    notifications: notifications.slice(0, limit),
    unreadCount,
    nextCursor: null,
    hasMore: false,
  });
}
