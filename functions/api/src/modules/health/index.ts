/**
 * Example module: each domain concept lives in its own folder under modules/
 * with a single public `index.ts`. Routes call into the module; modules don't
 * know about HTTP.
 */

export function ping(): { ok: true; at: string } {
  return { ok: true, at: new Date().toISOString() };
}
