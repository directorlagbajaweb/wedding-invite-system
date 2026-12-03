import { EVENT } from "./event";

export const MAX_EMAIL_LENGTH = 254;

// The browser's own rule for <input type="email">, plus a dot in the domain (so "a@b" is rejected).
const EMAIL_PATTERN =
  /^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)+$/;

export const BAD_EMAIL = "Enter a valid email address, like name@example.com.";

/**
 * Email from a CSV/form value: trimmed and lowercased.
 * Blank returns { ok: true, email: null }. Anything that isn't a valid address returns { ok: false }.
 */
export function parseEmail(v: unknown): { ok: true; email: string | null } | { ok: false } {
  const email = String(v ?? "").trim().toLowerCase();
  if (email === "") return { ok: true, email: null };
  if (email.length > MAX_EMAIL_LENGTH || !EMAIL_PATTERN.test(email)) return { ok: false };
  return { ok: true, email };
}

/** mailto: link with the invitation, or null if there's no valid email. */
export function emailInviteLink(email: string | null, name: string, inviteUrl: string): string | null {
  const parsed = parseEmail(email);
  if (!parsed.ok || !parsed.email) return null;
  const firstName = name.trim().split(/\s+/)[0] ?? "";
  const subject = `You're invited to ${EVENT.couple}'s wedding`;
  const body = [
    `Hi ${firstName},`,
    "",
    `You're invited to ${EVENT.couple}'s wedding on ${EVENT.dateDisplay} \u{1F48D}`,
    "",
    "Open your personal invitation here:",
    inviteUrl,
    "",
    "Please RSVP on your invitation by 6th December.",
    "",
    "With love,",
    EVENT.couple,
  ].join("\r\n"); // mailto bodies use CRLF line breaks (RFC 6068)
  // Encode the address too (e.g. "+" or "&" in the local part), but keep the "@" readable.
  const to = encodeURIComponent(parsed.email).replace(/%40/g, "@");
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
