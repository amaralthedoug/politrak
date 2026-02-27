import { NextRequest, NextResponse } from "next/server";
import { MOCK_POLITICIANS } from "@/lib/mock-data";

const MAX_FOLLOWS_FREE = 10;

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const limit = Math.min(parseInt(searchParams.get("limit") || "20"), 50);

  const followed = MOCK_POLITICIANS.filter((p) => p.isFollowed);

  return NextResponse.json({
    politicians: followed.slice(0, limit),
    followCount: followed.length,
    maxFollows: MAX_FOLLOWS_FREE,
  });
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { politicianId, action } = body;

  if (!politicianId || !action) {
    return NextResponse.json(
      { error: "Campos politicianId e action são obrigatórios" },
      { status: 400 }
    );
  }

  if (action !== "follow" && action !== "unfollow") {
    return NextResponse.json(
      { error: "Action deve ser 'follow' ou 'unfollow'" },
      { status: 400 }
    );
  }

  const politician = MOCK_POLITICIANS.find((p) => p.id === politicianId);
  if (!politician) {
    return NextResponse.json(
      { error: "Parlamentar não encontrado" },
      { status: 404 }
    );
  }

  // Mock: check follow limit for free tier
  const currentFollowCount = MOCK_POLITICIANS.filter((p) => p.isFollowed).length;
  if (action === "follow" && currentFollowCount >= MAX_FOLLOWS_FREE) {
    return NextResponse.json(
      { error: `Limite de ${MAX_FOLLOWS_FREE} follows atingido (free tier)` },
      { status: 429 }
    );
  }

  return NextResponse.json({
    success: true,
    isFollowed: action === "follow",
  });
}
