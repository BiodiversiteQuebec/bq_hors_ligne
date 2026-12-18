// Cloudflare Worker: answers every request on the portal's hostnames with the
// maintenance page and HTTP 503, so search engines treat the outage as temporary.
// Static files under /assets/ and /favicon.ico are served normally (200) so the page renders.

const PASSTHROUGH = [/^\/assets\//, /^\/favicon\.ico$/];

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (PASSTHROUGH.some((re) => re.test(url.pathname))) {
      return env.ASSETS.fetch(request);
    }

    // Load index.html from the static assets ("/" maps to index.html).
    const page = await env.ASSETS.fetch(new Request(new URL("/", url)));
    const html = await page.text();

    return new Response(request.method === "HEAD" ? null : html, {
      status: 503,
      statusText: "Service Unavailable",
      headers: {
        "Content-Type": "text/html; charset=utf-8",
        // Seconds, or an HTTP date such as "Mon, 05 Jan 2027 13:00:00 GMT".
        "Retry-After": env.RETRY_AFTER || "86400",
        "Cache-Control": "no-store",
      },
    });
  },
};
