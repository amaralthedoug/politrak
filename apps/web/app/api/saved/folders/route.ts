import { NextRequest, NextResponse } from "next/server";
import { MOCK_SAVED_FOLDERS } from "@/lib/mock-data";

export async function GET() {
  return NextResponse.json({ folders: MOCK_SAVED_FOLDERS });
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { name } = body;

  if (!name || name.length === 0) {
    return NextResponse.json(
      { error: "Campo 'name' é obrigatório" },
      { status: 400 }
    );
  }

  if (name.length > 50) {
    return NextResponse.json(
      { error: "Nome da pasta deve ter no máximo 50 caracteres" },
      { status: 400 }
    );
  }

  const newFolder = {
    id: `f${Date.now()}`,
    userId: "user-1",
    name,
    itemCount: 0,
    createdAt: new Date().toISOString(),
  };

  return NextResponse.json(newFolder, { status: 201 });
}
