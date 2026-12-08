declare const process: { env: Record<string, string | undefined> };

const limits = { first_name: 100, last_name: 100, email: 254, phone: 40, message: 3000, website: 200 };
type Contact = Record<keyof typeof limits, string>;
const bodyLimit = 24 * 1024;

function reply(status: number, ok = false, headers: HeadersInit = {}): Response {
  return Response.json({ ok }, { status, headers: { "Cache-Control": "no-store", ...headers } });
}

async function readContact(request: Request): Promise<Contact | Response> {
  if (!request.body) return reply(400);
  const reader = request.body.getReader();
  const decoder = new TextDecoder("utf-8", { fatal: true });
  let size = 0;
  let text = "";
  try {
    for (;;) {
      const { value, done } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > bodyLimit) {
        await reader.cancel();
        return reply(413);
      }
      text += decoder.decode(value, { stream: true });
    }
    const raw: unknown = JSON.parse(text + decoder.decode());
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) return reply(400);
    const fields = raw as Record<string, unknown>;
    const contact: Contact = { first_name: "", last_name: "", email: "", phone: "", message: "", website: "" };
    for (const key of Object.keys(limits) as (keyof Contact)[]) {
      const value = fields[key];
      if (value === undefined) continue;
      if (typeof value !== "string" || value.length > limits[key]) return reply(400);
      contact[key] = value.trim();
    }
    if (!contact.first_name || !contact.last_name || contact.website ||
      !/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(contact.email)) return reply(400);
    return contact;
  } catch {
    return reply(400);
  } finally {
    reader.releaseLock();
  }
}

export default {
  async fetch(request: Request): Promise<Response> {
    if (request.method !== "POST") return reply(405, false, { Allow: "POST" });
    if (request.headers.get("Origin") !== new URL(request.url).origin) return reply(403);
    if (request.headers.get("Content-Type")?.split(";", 1)[0].trim().toLowerCase() !== "application/json") {
      return reply(415);
    }
    const contact = await readContact(request);
    if (contact instanceof Response) return contact;
    const token = process.env.RESEND_API_KEY;
    const from = process.env.CONTACT_FROM_EMAIL;
    const to = process.env.CONTACT_TO_EMAIL;
    if (!token || !from || !to) return reply(503);

    try {
      const result = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from,
          to: [to],
          reply_to: contact.email,
          subject: "New Hawaiʻi NbS Hub contact submission",
          text: [
            `Name: ${contact.first_name} ${contact.last_name}`,
            `Email: ${contact.email}`,
            contact.phone && `Phone: ${contact.phone}`,
            contact.message && `\nMessage:\n${contact.message}`,
          ].filter(Boolean).join("\n"),
        }),
        signal: AbortSignal.timeout(8000),
      });
      if (!result.ok) return reply(502);
      const receipt: unknown = await result.json();
      return receipt && typeof receipt === "object" && "id" in receipt && typeof receipt.id === "string" && receipt.id
        ? reply(200, true)
        : reply(502);
    } catch {
      return reply(502);
    }
  },
};
