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

interface SearchEntry {
  title: string;
  description: string;
  url: string;
  text: string;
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

function decodeHtmlEntities(value: string): string {
  return value
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&nbsp;/g, " ");
}

async function handleSearchRequest(
  request: Request,
  url: URL,
  assets: AssetsBinding
): Promise<Response> {
  const rawQuery = (url.searchParams.get("q") || "")
    .replace(/[\r\n]+/g, " ")
    .trim()
    .slice(0, 200);
  const safeDisplayQuery = rawQuery.replace(/"/g, "'");
  const terms = rawQuery
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 12);

  const indexRes = await assets.fetch(
    new Request(new URL("/search-index.json", url.origin), { method: "GET" })
  );

  if (!indexRes.ok) {
    const errorBody =
      "# Search temporarily unavailable\n\nThe search index is currently unavailable. Please retry shortly.\n";
    const errorHeaders = new Headers({
      "Content-Type": "text/markdown; charset=utf-8",
      "Retry-After": "60",
      "Cache-Control": "no-store",
      "Access-Control-Allow-Origin": "*",
    });
    applyStandardHeaders(errorHeaders, url.pathname);
    return new Response(request.method === "HEAD" ? null : errorBody, {
      status: 503,
      headers: errorHeaders,
    });
  }

  let entries: SearchEntry[] = [];
  try {
    const parsed = (await indexRes.json()) as unknown;
    if (Array.isArray(parsed)) {
      entries = parsed as SearchEntry[];
    }
  } catch {
    const errorBody =
      "# Search temporarily unavailable\n\nThe search index could not be parsed. Please retry shortly.\n";
    const errorHeaders = new Headers({
      "Content-Type": "text/markdown; charset=utf-8",
      "Retry-After": "60",
      "Cache-Control": "no-store",
      "Access-Control-Allow-Origin": "*",
    });
    applyStandardHeaders(errorHeaders, url.pathname);
    return new Response(request.method === "HEAD" ? null : errorBody, {
      status: 503,
      headers: errorHeaders,
    });
  }

  const scored = entries
    .map((entry) => {
      if (terms.length === 0) return { entry, score: 1 };
      const titleLow = entry.title.toLowerCase();
      const descLow = entry.description.toLowerCase();
      const textLow = entry.text.toLowerCase();
      let score = 0;
      for (const term of terms) {
        if (titleLow.includes(term)) score += 10;
        if (descLow.includes(term)) score += 5;
        if (textLow.includes(term)) score += 1;
      }
      return { entry, score };
    })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 10);

  const lines: string[] = [
    "# Search results",
    "",
    safeDisplayQuery
      ? `Showing ${scored.length} result${scored.length === 1 ? "" : "s"} for "${safeDisplayQuery}".`
      : `Showing ${scored.length} pages from Little Wise Kids.`,
    "",
  ];

  if (scored.length === 0) {
    lines.push("No matching pages found. Try searching for fees, funding, hours, nutrition, policies, welcome pack, or contact.");
  } else {
    for (const { entry } of scored) {
      const fullUrl = new URL(entry.url, url.origin).toString();
      lines.push(`- [${decodeHtmlEntities(entry.title)}](${fullUrl})`);
      if (entry.description) {
        lines.push(`  ${decodeHtmlEntities(entry.description)}`);
      }
    }
  }

  const body = lines.join("\n") + "\n";
  const headers = new Headers({
    "Content-Type": "text/markdown; charset=utf-8",
    "Accept-Query": "q",
    "Access-Control-Allow-Origin": "*",
    "Cache-Control": "public, max-age=60",
    "X-Markdown-Tokens": Math.ceil(body.length / 4).toString(),
  });
  applyStandardHeaders(headers, url.pathname);

  return new Response(request.method === "HEAD" ? null : body, {
    status: 200,
    headers,
  });
}

function withAgentFrontMatter(markdown: string, origin: string): string {
  if (markdown.startsWith("---\n")) return markdown;
  const frontMatter = [
    "---",
    "agent:",
    `  endpoint: "${origin}/.well-known/search?q={query}"`,
    '  method: "GET"',
    '  instructions: "Query /.well-known/search?q={query} for markdown search results across Little Wise Kids pages."',
    `  documentation: "${origin}/llms.txt"`,
    "---",
    "",
  ].join("\n");
  return `${frontMatter}${markdown}`;
}

export default {
  async fetch(request: Request, env: WorkerEnv): Promise<Response> {
    if (!env.ASSETS) {
      return new Response("Not Found", { status: 404 });
    }

    const url = new URL(request.url);
    if (
      url.protocol === "http:" &&
      url.hostname !== "localhost" &&
      url.hostname !== "127.0.0.1"
    ) {
      url.protocol = "https:";
      return Response.redirect(url.toString(), 301);
    }

    const { pathname } = url;
    const isReadMethod = request.method === "GET" || request.method === "HEAD";

    if (isReadMethod && pathname === "/.well-known/search") {
      return handleSearchRequest(request, url, env.ASSETS);
    }

    const mdAssetPath = isReadMethod ? toMarkdownAssetPath(pathname) : null;

    if (mdAssetPath && prefersMarkdown(request.headers.get("accept"))) {
      const mdUrl = new URL(mdAssetPath, url.origin);
      const mdResponse = await env.ASSETS.fetch(new Request(mdUrl, { method: "GET" }));

      if (mdResponse.ok) {
        const markdown = withAgentFrontMatter(await mdResponse.text(), url.origin);
        const headers = new Headers(mdResponse.headers);
        headers.set("Content-Type", "text/markdown; charset=utf-8");
        headers.set("Cache-Control", "no-store");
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
        const markdown = withAgentFrontMatter(htmlToMarkdown(await fallbackHtml.text()), url.origin);
        const headers = new Headers(fallbackHtml.headers);
        headers.set("Content-Type", "text/markdown; charset=utf-8");
        headers.set("Cache-Control", "no-store");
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
    if (
      contentType.toLowerCase().includes("text/html") &&
      !contentType.toLowerCase().includes("charset=")
    ) {
      headers.set("Content-Type", "text/html; charset=utf-8");
    }
    if (mdAssetPath && (contentType.includes("text/html") || contentType.includes("text/markdown"))) {
      headers.set("Cache-Control", "private, no-cache");
      appendVaryAccept(headers);
    }

    return new Response(response.body, {
      status: response.status,
      statusText: response.statusText,
      headers,
    });
  },
};
