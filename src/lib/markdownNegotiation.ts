const NON_HTML_EXTENSION_RE = /\.(?:md|txt|xml|json|js|mjs|cjs|css|map|png|jpe?g|webp|avif|gif|svg|ico|woff2?|ttf|eot|pdf|mp4|webm|webmanifest)$/i;

function parseQuality(rawParams: string[]): number {
  for (const param of rawParams) {
    const [key, value] = param.split("=").map((part) => part.trim().toLowerCase());
    if (key === "q" && value !== undefined) {
      const parsed = Number.parseFloat(value);
      return Number.isNaN(parsed) ? 0 : Math.max(0, Math.min(1, parsed));
    }
  }
  return 1;
}

/**
 * Returns true when an HTTP Accept header requests text/markdown with a non-zero
 * quality weight at least as high as an explicit text/html preference.
 */
export function prefersMarkdown(acceptHeader: string | null | undefined): boolean {
  if (!acceptHeader) return false;

  let markdownQ = -1;
  let htmlQ = -1;

  for (const part of acceptHeader.split(",")) {
    const [rawType, ...params] = part.trim().split(";");
    const mediaType = rawType?.trim().toLowerCase();
    if (!mediaType) continue;

    if (mediaType === "text/markdown") {
      markdownQ = Math.max(markdownQ, parseQuality(params));
    } else if (mediaType === "text/html") {
      htmlQ = Math.max(htmlQ, parseQuality(params));
    }
  }

  if (markdownQ <= 0) return false;
  if (htmlQ > markdownQ) return false;
  return true;
}

/**
 * Maps an HTML page pathname to its pre-generated Markdown asset path,
 * or returns null for non-HTML / excluded paths (e.g. /admin, static assets).
 */
export function toMarkdownAssetPath(pathname: string): string | null {
  if (pathname === "/admin" || pathname.startsWith("/admin/")) {
    return null;
  }

  if (NON_HTML_EXTENSION_RE.test(pathname)) {
    return null;
  }

  if (pathname === "/" || pathname === "/index.html") {
    return "/index.md";
  }

  const trimmed = pathname.endsWith("/") ? pathname.slice(0, -1) : pathname;
  if (trimmed.endsWith(".html")) {
    return `${trimmed.slice(0, -5)}.md`;
  }

  return `${trimmed}.md`;
}

/**
 * Adds "Accept" to a Vary header without duplicating existing tokens.
 */
export function appendVaryAccept(headers: Headers): void {
  const existing = headers.get("Vary");
  if (!existing) {
    headers.set("Vary", "Accept");
    return;
  }

  const tokens = existing
    .split(",")
    .map((token) => token.trim())
    .filter(Boolean);

  if (!tokens.some((token) => token.toLowerCase() === "accept")) {
    tokens.push("Accept");
    headers.set("Vary", tokens.join(", "));
  }
}

export function htmlToMarkdown(html: string): string {
  const markdown = html
    .replace(/<head[^>]*>[\s\S]*?<\/head>/gi, "")
    .replace(/<script[^>]*>[\s\S]*?<\/script>/gi, "")
    .replace(/<style[^>]*>[\s\S]*?<\/style>/gi, "")
    .replace(/<svg[^>]*>[\s\S]*?<\/svg>/gi, "")
    .replace(/<h([1-6])[^>]*>(.*?)<\/h\1>/gi, (_match, level, content) => {
      return `\n${"#".repeat(Number.parseInt(level, 10))} ${content.replace(/<[^>]+>/g, "").trim()}\n`;
    })
    .replace(/<p[^>]*>(.*?)<\/p>/gi, (_match, content) => `\n${content.replace(/<[^>]+>/g, "").trim()}\n`)
    .replace(/<a[^>]*href="([^"]*)"[^>]*>(.*?)<\/a>/gi, (_match, href, text) => {
      const cleanText = text.replace(/<[^>]+>/g, "").trim();
      return cleanText ? `[${cleanText}](${href})` : "";
    })
    .replace(/<li[^>]*>(.*?)<\/li>/gi, (_match, content) => `\n- ${content.replace(/<[^>]+>/g, "").trim()}`)
    .replace(/<[^>]+>/g, " ")
    .replace(/\n\s+\n/g, "\n\n")
    .replace(/ {2,}/g, " ")
    .trim();

  return markdown || "# Markdown Version\n\nPage content not easily convertible.";
}

export function markdownToPlainText(markdown: string): string {
  return markdown
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, "$1 ($2)")
    .replace(/^#+\s+/gm, "")
    .replace(/^-\s+/gm, "• ");
}
