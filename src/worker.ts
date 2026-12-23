import {
  appendVaryAccept,
  htmlToMarkdown,
  prefersMarkdown,
  toMarkdownAssetPath,
} from "./lib/markdownNegotiation";

interface AssetsBinding {
  fetch(input: Request | URL | string, init?: RequestInit): Promise<Response>;
}

interface WorkerEnv {
  ASSETS?: AssetsBinding;
  [key: string]: unknown;
}

const SECURITY_HEADERS: ReadonlyArray<readonly [string, string]> = [
  ["X-Content-Type-Options", "nosniff"],
  ["X-Frame-Options", "DENY"],
  ["Referrer-Policy", "strict-origin-when-cross-origin"],
  ["Permissions-Policy", "camera=(), microphone=(), geolocation=()"],
  ["Strict-Transport-Security", "max-age=31536000"],
  [
    "Content-Security-Policy-Report-Only",
    "default-src 'self' https: 'unsafe-inline' 'unsafe-eval' data:",
  ],
];

const HOME_LINK_HEADER =
  '</.well-known/api-catalog>; rel="api-catalog", </.well-known/mcp/server-card.json>; rel="service-desc", </.well-known/ai-catalog.json>; rel="ai-catalog"';

function applyStandardHeaders(headers: Headers, pathname: string): void {
  for (const [name, value] of SECURITY_HEADERS) {
    if (!headers.has(name)) {
      headers.set(name, value);
    }
  }

  if (pathname === "/" || pathname === "/index.html") {
    headers.set("Link", HOME_LINK_HEADER);
  }

  if (pathname === "/admin" || pathname.startsWith("/admin/")) {
    headers.set("X-Robots-Tag", "noindex, nofollow");
  }
}

export default {
  async fetch(request: Request, env: WorkerEnv): Promise<Response> {
    if (!env.ASSETS) {
      return new Response("Not Found", { status: 404 });
    }

    const url = new URL(request.url);
    const { pathname } = url;
    const isReadMethod = request.method === "GET" || request.method === "HEAD";
    const mdAssetPath = isReadMethod ? toMarkdownAssetPath(pathname) : null;

    if (mdAssetPath && prefersMarkdown(request.headers.get("accept"))) {
      const mdUrl = new URL(mdAssetPath, url.origin);
      const mdResponse = await env.ASSETS.fetch(new Request(mdUrl, { method: "GET" }));

      if (mdResponse.ok) {
        const markdown = await mdResponse.text();
        const headers = new Headers(mdResponse.headers);
        headers.set("Content-Type", "text/markdown; charset=utf-8");
        headers.set("X-Markdown-Tokens", Math.ceil(markdown.length / 4).toString());
        headers.delete("Content-Length");
        appendVaryAccept(headers);
        applyStandardHeaders(headers, pathname);

        return new Response(request.method === "HEAD" ? null : markdown, {
          status: 200,
          headers,
        });
      }

      const fallbackHtml = await env.ASSETS.fetch(new Request(request.url, { method: "GET" }));
      const fallbackType = fallbackHtml.headers.get("content-type") || "";
      if (fallbackHtml.ok && fallbackType.includes("text/html")) {
        const html = await fallbackHtml.text();
        const markdown = htmlToMarkdown(html);
        const headers = new Headers(fallbackHtml.headers);
        headers.set("Content-Type", "text/markdown; charset=utf-8");
        headers.set("X-Markdown-Tokens", Math.ceil(markdown.length / 4).toString());
        headers.delete("Content-Length");
        appendVaryAccept(headers);
        applyStandardHeaders(headers, pathname);

        return new Response(request.method === "HEAD" ? null : markdown, {
          status: 200,
          headers,
        });
      }
    }

    const assetResponse = await env.ASSETS.fetch(request);
    let response = assetResponse;

    if (assetResponse.status === 404 && isReadMethod) {
      const notFound = await env.ASSETS.fetch(
        new Request(new URL("/404.html", url.origin), { method: "GET" })
      );
      if (notFound.ok) {
        response = new Response(request.method === "HEAD" ? null : notFound.body, {
          status: 404,
          headers: notFound.headers,
        });
      }
    }

    const headers = new Headers(response.headers);
    applyStandardHeaders(headers, pathname);

    const contentType = headers.get("content-type") || "";
    if (mdAssetPath && (contentType.includes("text/html") || contentType.includes("text/markdown"))) {
      appendVaryAccept(headers);
    }

    return new Response(response.body, {
      status: response.status,
      statusText: response.statusText,
      headers,
    });
  },
};
