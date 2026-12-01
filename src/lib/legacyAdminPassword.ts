export async function matchesLegacyAdminPassword(password: string): Promise<boolean> {
  const verifier = process.env.LEGACY_ADMIN_VERIFIER;
  if (!password || !verifier) return false;

  const [iterations, salt, expected] = verifier.split(':');
  const encoder = new TextEncoder();
  const bytes = encoder.encode(password);
  let digest: Uint8Array;
  if (globalThis.crypto?.subtle) {
    const key = await crypto.subtle.importKey('raw', bytes, 'PBKDF2', false, ['deriveBits']);
    const params = { name: 'PBKDF2', hash: 'SHA-256', salt: encoder.encode(salt), iterations: Number(iterations) };
    digest = new Uint8Array(await crypto.subtle.deriveBits(params, key, 256));
  } else {
    // Phones visiting the dev server over local-network HTTP have no SubtleCrypto.
    const { pbkdf2Async } = await import('@noble/hashes/pbkdf2.js');
    const { sha256 } = await import('@noble/hashes/sha2.js');
    digest = await pbkdf2Async(sha256, bytes, encoder.encode(salt), { c: Number(iterations), dkLen: 32 });
  }
  return Array.from(digest, byte => byte.toString(16).padStart(2, '0')).join('') === expected;
}
