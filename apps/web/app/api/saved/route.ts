import { NextRequest, NextResponse } from "next/server";
import { MOCK_POSTS } from "@/lib/mock-data";

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const folderId = searchParams.get("folderId");
  const limit = Math.min(parseInt(searchParams.get("limit") || "20"), 50);

  // Mock: return first 2 posts as "saved"
  let posts = MOCK_POSTS.slice(0, 2);

  // If filtering by folder, return subset
  if (folderId === "f1") {
    posts = MOCK_POSTS.filter((p) => p.type === "voto").slice(0, 3);
  } else if (folderId === "f2") {
    posts = MOCK_POSTS.filter((p) => p.type === "gasto").slice(0, 2);
  }

  return NextResponse.json({
    posts: posts.slice(0, limit),
    nextCursor: null,
    hasMore: false,
  });
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { postId, action, folderId } = body;

  if (!postId || !action) {
    return NextResponse.json(
      { error: "Campos postId e action são obrigatórios" },
      { status: 400 }
    );
  }

  if (action !== "save" && action !== "unsave") {
    return NextResponse.json(
      { error: "Action deve ser 'save' ou 'unsave'" },
      { status: 400 }
    );
  }

  return NextResponse.json({
    success: true,
    isSaved: action === "save",
    folderId: folderId || null,
  });
}
