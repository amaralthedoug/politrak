import { NextResponse } from "next/server";

export async function POST() {
  // Mock: mark all notifications as read
  return NextResponse.json({ success: true });
}
