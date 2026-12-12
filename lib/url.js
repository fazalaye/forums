/**
 * Guards outbound redirects and stored site URLs against open-redirect /
 * SSRF-style abuse: only absolute http(s) URLs whose host is publicly
 * resolvable are allowed. Anything else (javascript:, data:, file:,
 * private/loopback/link-local hosts, metadata endpoints like
 * 169.254.169.254) is rejected.
 */

const PRIVATE_HOSTS = /^(localhost$|.*\.local$|.*\.internal$|\[?::1\]?$/i);

function isPrivateIp(hostname) {
  const h = hostname.replace(/^\[|\]$/g, "");
  // IPv4 literals
  const m = h.match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/);
  if (m) {
    const [a, b] = [Number(m[1]), Number(m[2])];
    if (a === 0 || a === 10 || a === 127) return true;
    if (a === 169 && b === 254) return true; // link-local / cloud metadata
    if (a === 172 && b >= 16 && b <= 31) return true;
    if (a === 192 && b === 168) return true;
    if (a === 198 && (b === 18 || b === 19)) return true;
    if (a >= 224) return true; // multicast / reserved
    return false;
  }
  // IPv6 loopback / unique-local / link-local
  if (/^::1$/i.test(h)) return true;
  if (/^f[cd][0-9a-f]{2}:/i.test(h)) return true; // fc00::/7
  if (/^fe[89ab][0-9a-f]:/i.test(h)) return true; // fe80::/10
  return false;
}

export function isSafeExternalUrl(raw) {
  if (!raw || typeof raw !== "string") return false;
  let parsed;
  try {
    parsed = new URL(raw);
  } catch {
    return false;
  }
  if (parsed.protocol !== "http:" && parsed.protocol !== "https:") return false;
  const hostname = parsed.hostname.toLowerCase();
  if (!hostname || PRIVATE_HOSTS.test(hostname)) return false;
  if (isPrivateIp(hostname)) return false;
  return true;
}
