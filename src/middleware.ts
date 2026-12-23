import { defineMiddleware } from "astro:middleware";

function htmlToMarkdown(html: string): string {
  const markdown = html
    .replace(/<head[^>]*>[\s\S]*?<\/head>/gi, "") // Remove head
    .replace(/<script[^>]*>[\s\S]*?<\/script>/gi, "") // Remove scripts
    .replace(/<style[^>]*>[\s\S]*?<\/style>/gi, "") // Remove styles
    .replace(/<svg[^>]*>[\s\S]*?<\/svg>/gi, "") // Remove SVGs
    .replace(/<h([1-6])[^>]*>(.*?)<\/h\1>/gi, (_match, level, content) => {
      return `\n${"#".repeat(parseInt(level, 10))} ${content.replace(/<[^>]+>/g, "").trim()}\n`;
    })
    .replace(/<p[^>]*>(.*?)<\/p>/gi, (_match, content) => `\n${content.replace(/<[^>]+>/g, "").trim()}\n`)
    .replace(/<a[^>]*href="([^"]*)"[^>]*>(.*?)<\/a>/gi, "[$2]($1)")
    .replace(/<li[^>]*>(.*?)<\/li>/gi, (_match, content) => `\n- ${content.replace(/<[^>]+>/g, "").trim()}`)
    .replace(/<[^>]+>/g, " ")
    .replace(/\n\s+\n/g, "\n\n")
    .replace(/ {2,}/g, " ")
    .trim();

  return markdown || "# Markdown Version\n\nPage content not easily convertible.";
}

function markdownToPlainText(markdown: string): string {
  return markdown
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, "$1 ($2)")
    .replace(/^#+\s+/gm, "")
    .replace(/^-\s+/gm, "• ");
}

export const onRequest = defineMiddleware(async (context, next) => {
  const { pathname } = context.url;

  if (pathname === "/index.md" || pathname === "/index.txt") {
    const response = await next("/");
    if (!response.ok) {
      return response;
    }

    const html = await response.text();
    const markdown = htmlToMarkdown(html);

    if (pathname === "/index.txt") {
      const plainText = markdownToPlainText(markdown);
      return new Response(plainText, {
        status: 200,
        headers: {
          "Content-Type": "text/plain; charset=utf-8",
          "Vary": "Accept",
        },
      });
    }

    return new Response(markdown, {
      status: 200,
      headers: {
        "Content-Type": "text/markdown; charset=utf-8",
        "X-Markdown-Tokens": Math.round(markdown.length / 4).toString(),
        "Vary": "Accept",
      },
    });
  }

  const accept = context.request.headers.get("accept") || context.request.headers.get("Accept") || "";
  const response = await next();

  // If agent requests markdown
  if (accept.includes("text/markdown")) {
    const html = await response.text();
    const markdown = htmlToMarkdown(html);

    return new Response(markdown, {
      status: response.status,
      headers: {
        "Content-Type": "text/markdown; charset=utf-8",
        "X-Markdown-Tokens": Math.round(markdown.length / 4).toString(),
        "Vary": "Accept",
      },
    });
  }

  return response;
});
