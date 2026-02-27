import { NextRequest, NextResponse } from "next/server";
import { MOCK_POSTS } from "@/lib/mock-data";

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { postId, type } = body;

  if (!postId || !type) {
    return NextResponse.json(
      { error: "Campos postId e type são obrigatórios" },
      { status: 400 }
    );
  }

  if (!["like", "dislike", "remove"].includes(type)) {
    return NextResponse.json(
      { error: "Type deve ser 'like', 'dislike' ou 'remove'" },
      { status: 400 }
    );
  }

  const post = MOCK_POSTS.find((p) => p.id === postId);
  if (!post) {
    return NextResponse.json(
      { error: "Post não encontrado" },
      { status: 404 }
    );
  }

  // Mock: return current counts with simulated change
  let likeCount = post.likeCount;
  let dislikeCount = post.dislikeCount;

  if (type === "like") likeCount += 1;
  else if (type === "dislike") dislikeCount += 1;

  return NextResponse.json({
    success: true,
    likeCount,
    dislikeCount,
  });
}
