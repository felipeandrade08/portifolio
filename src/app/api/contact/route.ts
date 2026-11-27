import { z } from "zod";
import { site } from "@/data/site";

const schema = z.object({
  name: z.string().trim().min(2, "Informe seu nome.").max(80),
  email: z.string().trim().email("E-mail inválido.").max(120),
  message: z.string().trim().min(10, "Escreva uma mensagem um pouco maior.").max(2000),
  company: z.string().max(0).optional(), // armadilha anti-spam: humanos deixam vazio
});

const escape = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Requisição inválida." }, { status: 400 });
  }

  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return Response.json({ ok: false, error: parsed.error.issues[0]?.message ?? "Dados inválidos." }, { status: 400 });
  }

  const { name, email, message } = parsed.data;
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return Response.json({ ok: false, error: "O envio automático ainda não está configurado.", fallback: `mailto:${site.email}` }, { status: 503 });
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM ?? "Portfólio <onboarding@resend.dev>",
      to: [site.email],
      reply_to: email,
      subject: `Novo contato pelo portfólio: ${name}`,
      html: `<p><strong>${escape(name)}</strong> (${escape(email)}) escreveu:</p><p style="white-space:pre-wrap">${escape(message)}</p>`,
    }),
  });

  if (!res.ok) {
    return Response.json({ ok: false, error: "Não consegui enviar agora.", fallback: `mailto:${site.email}` }, { status: 502 });
  }
  return Response.json({ ok: true });
}
