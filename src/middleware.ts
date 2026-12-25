import { defineMiddleware } from "astro:middleware";
import {
  appendVaryAccept,
  htmlToMarkdown,
  markdownToPlainText,
  prefersMarkdown,
} from "./lib/markdownNegotiation";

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
          Vary: "Accept",
        },
      });
    }

    return new Response(markdown, {
      status: 200,
      headers: {
        "Content-Type": "text/markdown; charset=utf-8",
        "X-Markdown-Tokens": Math.ceil(markdown.length / 4).toString(),
        Vary: "Accept",
      },
    });
  }

  const accept = context.request.headers.get("accept") || "";
  const response = await next();
  const contentType = response.headers.get("content-type") || "";

  if (prefersMarkdown(accept) && contentType.includes("text/html")) {
    const html = await response.text();
    const markdown = htmlToMarkdown(html);

    return new Response(markdown, {
      status: response.status,
      headers: {
        "Content-Type": "text/markdown; charset=utf-8",
        "X-Markdown-Tokens": Math.ceil(markdown.length / 4).toString(),
        Vary: "Accept",
      },
    });
  }

  if (contentType.includes("text/html")) {
    const headers = new Headers(response.headers);
    if (!contentType.toLowerCase().includes("charset=")) {
      headers.set("Content-Type", "text/html; charset=utf-8");
    }
    appendVaryAccept(headers);
    return new Response(response.body, {
      status: response.status,
      statusText: response.statusText,
      headers,
    });
  }

  return response;
});
