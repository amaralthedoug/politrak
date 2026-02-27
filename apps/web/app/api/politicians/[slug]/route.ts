import { NextRequest, NextResponse } from "next/server";
import {
  findPoliticianBySlug,
  getPostsByPolitician,
  type TPoliticianProfile,
} from "@/lib/mock-data";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const politician = findPoliticianBySlug(slug);

  if (!politician) {
    return NextResponse.json(
      { error: "Parlamentar não encontrado" },
      { status: 404 }
    );
  }

  const recentPosts = getPostsByPolitician(politician.id);

  const profile: TPoliticianProfile = {
    ...politician,
    externalId: `ext-${politician.id}`,
    source: politician.role === "senador" ? "senado" : "camara",
    legislature: "57",
    status: "active",
    metadata: {},
    createdAt: "2025-01-01T00:00:00Z",
    updatedAt: "2025-11-22T00:00:00Z",
    followerCount: Math.floor(Math.random() * 50000) + 1000,
    stats: {
      totalVotes: Math.floor(Math.random() * 500) + 50,
      totalExpenses: Math.floor(Math.random() * 50000000) + 1000000,
      totalBills: Math.floor(Math.random() * 30) + 1,
      attendanceRate: Math.floor(Math.random() * 30) + 70,
      lastActivity: "2025-11-22T20:15:00Z",
    },
    recentPosts,
  };

  return NextResponse.json(profile);
}
