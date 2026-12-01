import { NextResponse } from "next/server";

export const runtime = "nodejs";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function inbox() {
  return (process.env.CONTACT_EMAIL || process.env.NEXT_PUBLIC_CONTACT_EMAIL || "maffagro1@gmail.com").trim();
}

export async function POST(request: Request) {
  const to = inbox();
  if (!to || !EMAIL_RE.test(to)) {
    return NextResponse.json({ error: "El correo de consultas no está configurado." }, { status: 503 });
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Consulta inválida." }, { status: 400 });
  }

  if (String(body.company ?? "").trim()) {
    return NextResponse.json({ ok: true });
  }

  const name = String(body.name ?? "").trim();
  const phone = String(body.phone ?? "").trim();
  const email = String(body.email ?? "").trim();
  const localidad = String(body.localidad ?? "").trim();
  const provincia = String(body.provincia ?? "").trim();
  const message = String(body.message ?? "").trim();

  if (!name) return NextResponse.json({ error: "Indicá tu nombre." }, { status: 400 });
  if (!email || !EMAIL_RE.test(email)) {
    return NextResponse.json({ error: "Indicá un e-mail válido." }, { status: 400 });
  }
  if (!phone) return NextResponse.json({ error: "Indicá un teléfono." }, { status: 400 });
  if (!localidad || !provincia) {
    return NextResponse.json({ error: "Indicá localidad y provincia." }, { status: 400 });
  }

  const payload = {
    name,
    email,
    telefono: phone,
    localidad,
    provincia,
    mensaje: message || "—",
    _subject: `MAFF Agro — consulta de ${name}`,
    _template: "table",
    _captcha: "false",
    _replyto: email,
  };

  const res = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(to)}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const text = await res.text();
    if (/activate|confirm/i.test(text)) {
      return NextResponse.json(
        { error: "Hay que confirmar el correo de MAFF. Revisá la bandeja y tocá el link de FormSubmit." },
        { status: 409 },
      );
    }
    return NextResponse.json({ error: "No se pudo enviar. Probá de nuevo en un momento." }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
