import { NextRequest, NextResponse } from "next/server";
import { MOCK_POLITICIANS } from "@/lib/mock-data";

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const uf = searchParams.get("uf");
  const party = searchParams.get("party");
  const role = searchParams.get("role");
  const limit = Math.min(parseInt(searchParams.get("limit") || "20"), 50);
  const cursor = searchParams.get("cursor");

  let politicians = [...MOCK_POLITICIANS];

  if (uf) politicians = politicians.filter((p) => p.stateUf === uf.toUpperCase());
  if (party) politicians = politicians.filter((p) => p.party === party.toUpperCase());
  if (role) politicians = politicians.filter((p) => p.role === role);

  // Cursor pagination
  let startIndex = 0;
  if (cursor) {
    const idx = politicians.findIndex((p) => p.id === cursor);
    if (idx >= 0) startIndex = idx + 1;
  }

  const paged = politicians.slice(startIndex, startIndex + limit);
  const hasMore = startIndex + limit < politicians.length;
  const nextCursor = hasMore ? paged[paged.length - 1]?.id ?? null : null;

  return NextResponse.json({ politicians: paged, nextCursor, hasMore });
}
