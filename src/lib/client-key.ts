// A rough key for rate limiting visitors who are not logged in. On Vercel the
// first x-forwarded-for entry is the visitor's IP. Never stored.
export function clientKey(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  return forwarded?.split(",")[0]?.trim() || request.headers.get("x-real-ip") || "unknown";
}
