import { NextRequest, NextResponse } from "next/server";
import { MOCK_POSTS } from "@/lib/mock-data";

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const tab = searchParams.get("tab") || "tudo";
  const cursor = searchParams.get("cursor");
  const limit = Math.min(parseInt(searchParams.get("limit") || "20"), 50);

  let posts = [...MOCK_POSTS];

  // Filter by tab
  if (tab === "seguindo") {
    posts = posts.filter((p) => p.politician.isFollowed);
  } else if (tab === "noticias") {
    posts = posts.filter((p) => p.type === "noticia");
  }

  // Sort by publishedAt desc
  posts.sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());

  // Cursor-based pagination
  let startIndex = 0;
  if (cursor) {
    const cursorIndex = posts.findIndex((p) => p.id === cursor);
    if (cursorIndex >= 0) startIndex = cursorIndex + 1;
  }

  const paged = posts.slice(startIndex, startIndex + limit);
  const hasMore = startIndex + limit < posts.length;
  const nextCursor = hasMore ? paged[paged.length - 1]?.id ?? null : null;

  return NextResponse.json(
    { posts: paged, nextCursor, hasMore },
    {
      headers: {
        "X-RateLimit-Limit": "60",
        "X-RateLimit-Remaining": "59",
      },
    }
  );
}
