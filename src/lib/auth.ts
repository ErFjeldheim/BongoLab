export const SESSION_COOKIE_NAME = "bongolab_session";
export const SESSION_MAX_AGE_SECONDS = 60 * 60 * 24 * 30; // 30 dager

function getSecret(): string {
  return process.env.AUTH_SECRET?.trim() || "bongolab-lenard-session-secret-2027-fjelldata";
}

export function getExpectedCredentials(): { username: string; password: string } {
  return {
    username: process.env.AUTH_USERNAME?.trim() || "Bongo",
    password: process.env.AUTH_PASSWORD?.trim() || "Omongo",
  };
}

function toBase64Url(bytes: Uint8Array): string {
  let binary = "";
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function fromBase64Url(str: string): Uint8Array {
  const padded = str.replace(/-/g, "+").replace(/_/g, "/") + "=".repeat((4 - (str.length % 4)) % 4);
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

async function signHmac(data: string): Promise<string> {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    enc.encode(getSecret()),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const sig = await crypto.subtle.sign("HMAC", key, enc.encode(data));
  return toBase64Url(new Uint8Array(sig));
}

function constantTimeEquals(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
}

export function verifyCredentials(username: string, password: string): boolean {
  const expected = getExpectedCredentials();
  const userOk = constantTimeEquals(username.trim().toLowerCase(), expected.username.toLowerCase());
  const passOk = constantTimeEquals(password, expected.password);
  return userOk && passOk;
}

export async function createSessionToken(username: string): Promise<string> {
  const payload = JSON.stringify({
    u: username,
    exp: Date.now() + SESSION_MAX_AGE_SECONDS * 1000,
  });
  const encodedPayload = toBase64Url(new TextEncoder().encode(payload));
  const sig = await signHmac(encodedPayload);
  return `${encodedPayload}.${sig}`;
}

export async function verifySessionToken(token: string | undefined): Promise<boolean> {
  if (!token) return false;
  const parts = token.split(".");
  if (parts.length !== 2) return false;
  const [encodedPayload, sig] = parts;
  if (!encodedPayload || !sig) return false;

  try {
    const expectedSig = await signHmac(encodedPayload);
    if (!constantTimeEquals(sig, expectedSig)) return false;

    const decoded = new TextDecoder().decode(fromBase64Url(encodedPayload));
    const parsed = JSON.parse(decoded) as { u?: string; exp?: number };
    if (!parsed.exp || Date.now() > parsed.exp) return false;
    return Boolean(parsed.u);
  } catch {
    return false;
  }
}
