import { NextRequest, NextResponse } from "next/server";
import { MOCK_POLITICIANS, MOCK_POSTS, MOCK_PARTIES } from "@/lib/mock-data";

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const q = searchParams.get("q");
  const scope = searchParams.get("scope") || "parlamentares";
  const uf = searchParams.get("uf");
  const party = searchParams.get("party");
  const limit = Math.min(parseInt(searchParams.get("limit") || "20"), 50);

  if (!q || q.length < 2) {
    return NextResponse.json(
      { error: "Parâmetro 'q' obrigatório (mínimo 2 caracteres)" },
      { status: 400 }
    );
  }

  const query = q.toLowerCase();

  if (scope === "parlamentares") {
    let results = MOCK_POLITICIANS.filter(
      (p) =>
        p.name.toLowerCase().includes(query) ||
        p.slug.includes(query) ||
        (p.party && p.party.toLowerCase().includes(query))
    );
    if (uf) results = results.filter((p) => p.stateUf === uf.toUpperCase());
    if (party) results = results.filter((p) => p.party === party.toUpperCase());

    return NextResponse.json({
      scope: "parlamentares",
      items: results.slice(0, limit),
      nextCursor: null,
      hasMore: false,
    });
  }

  if (scope === "partidos") {
    const results = MOCK_PARTIES.filter(
      (p) =>
        p.sigla.toLowerCase().includes(query) ||
        p.name.toLowerCase().includes(query)
    );
    return NextResponse.json({
      scope: "partidos",
      items: results.slice(0, limit),
      nextCursor: null,
      hasMore: false,
    });
  }

  if (scope === "votacoes") {
    const results = MOCK_POSTS.filter(
      (p) =>
        p.type === "voto" &&
        (p.title.toLowerCase().includes(query) ||
          (p.summary && p.summary.toLowerCase().includes(query)))
    );
    return NextResponse.json({
      scope: "votacoes",
      items: results.slice(0, limit),
      nextCursor: null,
      hasMore: false,
    });
  }

  if (scope === "projetos") {
    const results = MOCK_POSTS.filter(
      (p) =>
        p.type === "projeto" &&
        (p.title.toLowerCase().includes(query) ||
          (p.summary && p.summary.toLowerCase().includes(query)))
    );
    return NextResponse.json({
      scope: "projetos",
      items: results.slice(0, limit),
      nextCursor: null,
      hasMore: false,
    });
  }

  return NextResponse.json(
    { error: "Scope inválido. Use: parlamentares, partidos, votacoes, projetos" },
    { status: 400 }
  );
}
