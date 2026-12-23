import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import test from "node:test";
import {
  appendVaryAccept,
  prefersMarkdown,
  toMarkdownAssetPath,
} from "./markdownNegotiation.ts";

const root = process.cwd();

test("prefersMarkdown negotiates Accept headers properly", () => {
  assert.equal(prefersMarkdown("text/markdown"), true);
  assert.equal(prefersMarkdown("text/markdown, text/html;q=0.9"), true);
  assert.equal(prefersMarkdown("text/markdown;q=0.8, */*;q=0.5"), true);
  assert.equal(prefersMarkdown("text/html, application/xhtml+xml, */*;q=0.8"), false);
  assert.equal(prefersMarkdown("text/html, text/markdown;q=0.5"), false);
  assert.equal(prefersMarkdown("text/markdown;q=0"), false);
  assert.equal(prefersMarkdown(""), false);
  assert.equal(prefersMarkdown(null), false);
});

test("toMarkdownAssetPath maps HTML routes and skips static/admin paths", () => {
  assert.equal(toMarkdownAssetPath("/"), "/index.md");
  assert.equal(toMarkdownAssetPath("/index.html"), "/index.md");
  assert.equal(toMarkdownAssetPath("/fees-funding"), "/fees-funding.md");
  assert.equal(toMarkdownAssetPath("/fees-funding/"), "/fees-funding.md");
  assert.equal(toMarkdownAssetPath("/blog/welcome-to-little-wise-kids"), "/blog/welcome-to-little-wise-kids.md");
  assert.equal(toMarkdownAssetPath("/admin"), null);
  assert.equal(toMarkdownAssetPath("/admin/desk"), null);
  assert.equal(toMarkdownAssetPath("/index.md"), null);
  assert.equal(toMarkdownAssetPath("/robots.txt"), null);
  assert.equal(toMarkdownAssetPath("/.well-known/ai-catalog.json"), null);
});

test("appendVaryAccept adds Accept without duplicating", () => {
  const h1 = new Headers();
  appendVaryAccept(h1);
  assert.equal(h1.get("Vary"), "Accept");

  const h2 = new Headers({ Vary: "Accept-Encoding" });
  appendVaryAccept(h2);
  assert.equal(h2.get("Vary"), "Accept-Encoding, Accept");

  const h3 = new Headers({ Vary: "Accept-Encoding, accept" });
  appendVaryAccept(h3);
  assert.equal(h3.get("Vary"), "Accept-Encoding, accept");
});

test("Agent Skills discovery index conforms to RFC v0.2.0 with valid sha256 digest", () => {
  const indexPath = resolve(root, "public/.well-known/agent-skills/index.json");
  const index = JSON.parse(readFileSync(indexPath, "utf8"));

  assert.equal(index.$schema, "https://schemas.agentskills.io/discovery/0.2.0/schema.json");
  assert.ok(Array.isArray(index.skills) && index.skills.length > 0);

  const skillNameRe = /^[a-z0-9](?:[a-z0-9-]{0,62}[a-z0-9])?$/;
  const digestRe = /^sha256:[0-9a-f]{64}$/;

  for (const skill of index.skills) {
    assert.match(skill.name, skillNameRe);
    assert.ok(!skill.name.includes("--"), "skill name must use single hyphens");
    assert.ok(skill.type === "skill-md" || skill.type === "archive");
    assert.equal(typeof skill.description, "string");
    assert.ok(skill.description.length > 0);
    assert.match(skill.url, /^https:\/\/littlewisekids\.co\.uk\/\.well-known\/agent-skills\//);
    assert.match(skill.digest, digestRe);

    const localSkillPath = resolve(
      root,
      "public",
      new URL(skill.url).pathname.replace(/^\/+/, "")
    );
    const bytes = readFileSync(localSkillPath);
    const actualDigest = `sha256:${createHash("sha256").update(bytes).digest("hex")}`;
    assert.equal(skill.digest, actualDigest);
  }
});

test("ARD ai-catalog.json conforms to spec requirements", () => {
  const catalogPath = resolve(root, "public/.well-known/ai-catalog.json");
  const catalog = JSON.parse(readFileSync(catalogPath, "utf8"));

  assert.equal(catalog.specVersion, "0.9");
  assert.equal(catalog.host?.displayName, "Little Wise Kids");
  assert.equal(catalog.host?.identifier, "did:web:littlewisekids.co.uk");
  assert.ok(Array.isArray(catalog.entries) && catalog.entries.length > 0);

  for (const entry of catalog.entries) {
    assert.match(entry.identifier, /^urn:air:littlewisekids\.co\.uk:[a-z0-9/-]+(?::[a-z0-9-]+)?$/);
    const components = entry.identifier.slice("urn:air:".length).split(":");
    assert.ok(components.length >= 2 && components.length <= 3);
    assert.equal(typeof entry.displayName, "string");
    assert.ok(entry.displayName.length > 0);
    assert.match(entry.type, /^[a-z0-9!#$&^_.+-]+\/[a-z0-9!#$&^_.+-]+$/i);

    const hasUrl = typeof entry.url === "string" && entry.url.length > 0;
    const hasData = entry.data !== undefined;
    assert.notEqual(hasUrl, hasData, "entry must have exactly one of url or data");

    assert.ok(Array.isArray(entry.representativeQueries));
    assert.ok(
      entry.representativeQueries.length >= 2 && entry.representativeQueries.length <= 5,
      "entry should have 2-5 representativeQueries"
    );
  }
});
