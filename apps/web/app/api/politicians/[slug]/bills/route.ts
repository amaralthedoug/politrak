import { NextRequest, NextResponse } from "next/server";
import { findPoliticianBySlug, getPostsByPolitician } from "@/lib/mock-data";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const politician = findPoliticianBySlug(slug);

  if (!politician) {
    return NextResponse.json({ error: "Parlamentar não encontrado" }, { status: 404 });
  }

  const posts = getPostsByPolitician(politician.id).filter((p) => p.type === "projeto");

  return NextResponse.json({ posts, nextCursor: null, hasMore: false });
}
