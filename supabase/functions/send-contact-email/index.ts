import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { Resend } from "https://esm.sh/resend@4.0.0";

const resend = new Resend(Deno.env.get("RESEND_API_KEY"));

// The only address this function will ever send to. Never take a recipient
// from the request: the endpoint is public, so that would make it a mail relay.
const OWNER_EMAIL = "yanikamanikanta24@gmail.com";

const MAX_BODY_CHARS = 20_000;
const LIMITS = { name: 100, email: 254, message: 5000 };

// Best effort only: state is per function instance and resets on cold start.
const RATE_MAX = 5;
const RATE_WINDOW_MS = 10 * 60 * 1000;
const hits = new Map<string, number[]>();

const isRateLimited = (key: string): boolean => {
  const now = Date.now();
  if (hits.size > 5000) hits.clear();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  if (recent.length >= RATE_MAX) {
    hits.set(key, recent);
    return true;
  }
  recent.push(now);
  hits.set(key, recent);
  return false;
};

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};

const json = (status: number, body: Record<string, unknown>) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json", ...corsHeaders },
  });

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

const EMAIL_RE = /^[^\s@<>(),;:"\\[\]]+@[^\s@<>(),;:"\\[\]]+\.[^\s@<>(),;:"\\[\]]+$/;

const handler = async (req: Request): Promise<Response> => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }
  if (req.method !== "POST") {
    return json(405, { error: "Method not allowed" });
  }

  let body: unknown;
  try {
    const raw = await req.text();
    if (raw.length > MAX_BODY_CHARS) return json(413, { error: "Message is too long" });
    body = JSON.parse(raw);
  } catch {
    return json(400, { error: "Invalid request" });
  }

  const fields = (body ?? {}) as Record<string, unknown>;
  if (
    typeof fields.name !== "string" ||
    typeof fields.email !== "string" ||
    typeof fields.message !== "string"
  ) {
    return json(400, { error: "Missing required fields" });
  }

  const name = fields.name.replace(/[\u0000-\u001f\u007f]+/g, " ").trim();
  const email = fields.email.trim();
  const message = fields.message.trim();

  if (!name || !email || !message) return json(400, { error: "Missing required fields" });
  if (
    name.length > LIMITS.name ||
    email.length > LIMITS.email ||
    message.length > LIMITS.message
  ) {
    return json(400, { error: "One of the fields is too long" });
  }
  if (!EMAIL_RE.test(email)) return json(400, { error: "Invalid email address" });

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if (isRateLimited(ip)) {
    return json(429, { error: "Too many messages. Please try again later." });
  }

  try {
    const { error } = await resend.emails.send({
      from: "Portfolio <onboarding@resend.dev>", // Change to your verified domain
      to: [OWNER_EMAIL],
      replyTo: email,
      subject: `New Contact Form Message from ${name}`,
      html: `
        <h1>New Contact Form Submission</h1>
        <p><strong>From:</strong> ${escapeHtml(name)} (${escapeHtml(email)})</p>
        <p><strong>Message:</strong></p>
        <p>${escapeHtml(message).replace(/\r?\n/g, "<br>")}</p>
      `,
    });
    if (error) throw error;
    return json(200, { success: true, message: "Email sent successfully" });
  } catch (error) {
    console.error("Error in send-contact-email function:", error);
    return json(500, { error: "Failed to send email" });
  }
};

serve(handler);
