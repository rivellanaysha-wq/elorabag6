function toHex(buffer: ArrayBuffer): string {
  return Array.from(new Uint8Array(buffer)).
  map((b) => b.toString(16).padStart(2, '0')).
  join('');
}

export function createSalt(): string {
  const bytes = new Uint8Array(16);
  crypto.getRandomValues(bytes);
  return toHex(bytes.buffer);
}

/** SHA-256 hash with salt. Demo only — a production build must hash on the server. */
export async function hashPassword(password: string, salt: string): Promise<string> {
  const data = new TextEncoder().encode(`${salt}:${password}`);
  const digest = await crypto.subtle.digest('SHA-256', data);
  return toHex(digest);
}