import { NextResponse } from "next/server";

// Stub demonstrativo: valida o payload e responde com sucesso.
// Pronto para futura integração com e-mail transacional / CRM / planilha.
export async function POST(request: Request) {
  const body = await request.json().catch(() => null);

  if (
    !body ||
    typeof body.name !== "string" ||
    typeof body.email !== "string" ||
    typeof body.message !== "string"
  ) {
    return NextResponse.json({ ok: false, error: "Payload inválido." }, { status: 400 });
  }

  return NextResponse.json({ ok: true });
}
