#!/usr/bin/env node
/**
 * Idempotent Sanity uploader for curated Little Wise Kids nursery photography.
 *
 * Reads `sanity-upload/manifest.json`, uploads processed JPEG masters via the
 * Sanity Assets HTTP API (which deduplicates by SHA-1 hash), patches singleton
 * page image slots (`homePage`, `aboutPage`, `hoursNutritionPage`, and any
 * future `multilingualPage` slots), and creates/replaces `galleryPhoto`
 * documents using deterministic `_id`s (`galleryPhoto-curated-01`, ...).
 *
 * Usage:
 *   node scripts/upload-curated-to-sanity.mjs --dry-run   # Default safe check
 *   node scripts/upload-curated-to-sanity.mjs --execute   # Upload & mutate
 */

import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REPO_ROOT = path.resolve(__dirname, "..");
const MANIFEST_PATH = path.join(REPO_ROOT, "sanity-upload", "manifest.json");

const SINGLETON_DOCS = new Set([
  "homePage",
  "aboutPage",
  "hoursNutritionPage",
  "multilingualPage",
  "galleryPage",
]);

function parseArgs(argv) {
  const args = new Set(argv.slice(2));
  if (args.has("--help") || args.has("-h")) {
    console.log(`Usage:
  node scripts/upload-curated-to-sanity.mjs [--dry-run | --execute]

Options:
  --dry-run   Validate manifest, local files, and print planned Sanity mutations (default).
  --execute   Upload images to Sanity and apply document mutations.
  -h, --help  Show this help message.

Environment:
  SANITY_API_TOKEN   Write token for Sanity (falls back to ~/.config/sanity/config.json).
  SANITY_PROJECT_ID  Sanity project ID (default: c10vla3h).
  SANITY_DATASET     Sanity dataset (default: production).`);
    process.exit(0);
  }
  const execute = args.has("--execute");
  const dryRun = !execute || args.has("--dry-run");
  if (execute && args.has("--dry-run")) {
    console.error("Error: cannot pass both --dry-run and --execute.");
    process.exit(1);
  }
  return { dryRun, execute };
}

async function resolveSanityToken() {
  if (process.env.SANITY_API_TOKEN) {
    return { token: process.env.SANITY_API_TOKEN.trim(), source: "env:SANITY_API_TOKEN" };
  }
  if (process.env.SANITY_AUTH_TOKEN) {
    return { token: process.env.SANITY_AUTH_TOKEN.trim(), source: "env:SANITY_AUTH_TOKEN" };
  }

  const cliConfigPath = path.join(os.homedir(), ".config", "sanity", "config.json");
  try {
    const raw = await fs.readFile(cliConfigPath, "utf8");
    const parsed = JSON.parse(raw);
    if (typeof parsed.authToken === "string" && parsed.authToken.trim()) {
      return { token: parsed.authToken.trim(), source: cliConfigPath };
    }
  } catch {
    // Ignore missing or unreadable Sanity CLI config
  }

  return { token: null, source: null };
}

function deterministicKey(input) {
  return crypto.createHash("sha1").update(input).digest("hex").slice(0, 12);
}

function clampCaption(text, maxLen = 80) {
  if (!text) return "";
  return text.length <= maxLen ? text : `${text.slice(0, maxLen - 1).trimEnd()}…`;
}

function buildImageFieldValue(targetDoc, targetField, item, assetRef) {
  if (targetDoc === "hoursNutritionPage" && targetField === "nurseryChefImage") {
    return {
      _type: "image",
      altText: item.alt,
      asset: { _type: "reference", _ref: assetRef },
    };
  }

  return {
    _type: "contentImage",
    isDecorative: false,
    altText: item.alt,
    caption: item.caption || undefined,
    asset: { _type: "reference", _ref: assetRef },
  };
}

async function uploadImageAsset({ projectId, dataset, apiVersion, token, filePath, filename }) {
  const buffer = await fs.readFile(filePath);
  const url = `https://${projectId}.api.sanity.io/v${apiVersion}/assets/images/${dataset}?filename=${encodeURIComponent(filename)}`;

  const res = await fetch(url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "image/jpeg",
    },
    body: buffer,
  });

  if (!res.ok) {
    const body = await res.text();
    throw new Error(`Asset upload failed for ${filename} (${res.status}): ${body}`);
  }

  const json = await res.json();
  const assetId = json?.document?._id;
  if (!assetId) {
    throw new Error(`Unexpected Sanity asset upload response for ${filename}: ${JSON.stringify(json)}`);
  }
  return assetId;
}

async function commitMutations({ projectId, dataset, apiVersion, token, mutations }) {
  const url = `https://${projectId}.api.sanity.io/v${apiVersion}/data/mutate/${dataset}?returnIds=true`;
  const res = await fetch(url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ mutations }),
  });

  if (!res.ok) {
    const body = await res.text();
    throw new Error(`Sanity mutation failed (${res.status}): ${body}`);
  }

  return res.json();
}

async function main() {
  const { dryRun } = parseArgs(process.argv);

  let manifest;
  try {
    const raw = await fs.readFile(MANIFEST_PATH, "utf8");
    manifest = JSON.parse(raw);
  } catch (err) {
    console.error(`Failed to read manifest at ${MANIFEST_PATH}:`, err.message);
    process.exit(1);
  }

  const projectId = process.env.SANITY_PROJECT_ID || manifest.sanityProjectId || "c10vla3h";
  const dataset = process.env.SANITY_DATASET || manifest.sanityDataset || "production";
  const apiVersion = process.env.SANITY_API_VERSION || "2025-01-01";
  const { token, source: tokenSource } = await resolveSanityToken();

  console.log("=== Little Wise Kids — Curated Sanity Upload ===");
  console.log(`Mode:       ${dryRun ? "DRY RUN (no network writes)" : "EXECUTE (uploading & patching Sanity)"}`);
  console.log(`Target:     project=${projectId}, dataset=${dataset}, apiVersion=v${apiVersion}`);
  console.log(`Auth:       ${token ? `token found (${tokenSource})` : "no token found"}`);
  console.log(`Manifest:   ${manifest.items.length} curated items`);

  if (!dryRun && !token) {
    console.error(
      "\nError: Sanity auth token required for --execute. Set SANITY_API_TOKEN or log in via `npx sanity login`."
    );
    process.exit(1);
  }

  // 1. Validate all referenced image files exist on disk
  const itemsWithPaths = [];
  for (const item of manifest.items) {
    const filePath = path.join(REPO_ROOT, "sanity-upload", item.relativePath);
    try {
      const stat = await fs.stat(filePath);
      if (stat.size === 0) {
        throw new Error("File is empty");
      }
      itemsWithPaths.push({ ...item, filePath, actualBytes: stat.size });
    } catch (err) {
      console.error(`Missing or invalid asset file: ${filePath} (${err.message})`);
      process.exit(1);
    }
  }

  // 2. Upload (or simulate upload) for each needed asset
  const neededItems = itemsWithPaths.filter(
    (item) =>
      SINGLETON_DOCS.has(item.targetSanityDoc) ||
      (Array.isArray(item.additionalTargets) &&
        item.additionalTargets.some((t) => SINGLETON_DOCS.has(t.targetSanityDoc))) ||
      item.mealGalleryOrder != null ||
      item.galleryInclude ||
      item.showOnHomepage
  );

  const assetIdByFilename = new Map();
  console.log(`\n[1/3] Assets to upload: ${neededItems.length}`);
  for (const item of neededItems) {
    if (dryRun) {
      const fakeId = `image-dryrun-${deterministicKey(item.filename)}-${item.width}x${item.height}-jpg`;
      assetIdByFilename.set(item.filename, fakeId);
      console.log(
        `  - [dry-run] ${item.relativePath} (${item.width}x${item.height}, ${(item.actualBytes / 1024).toFixed(0)} KB) -> ${fakeId}`
      );
    } else {
      const assetId = await uploadImageAsset({
        projectId,
        dataset,
        apiVersion,
        token,
        filePath: item.filePath,
        filename: item.filename,
      });
      assetIdByFilename.set(item.filename, assetId);
      console.log(`  - [uploaded] ${item.relativePath} -> ${assetId}`);
    }
  }

  // 3. Prepare singleton patches
  const singletonPatches = new Map();
  const addSingletonField = (docId, fieldName, item, assetRef) => {
    if (!SINGLETON_DOCS.has(docId) || !fieldName) return;
    if (!singletonPatches.has(docId)) {
      singletonPatches.set(docId, {});
    }
    singletonPatches.get(docId)[fieldName] = buildImageFieldValue(
      docId,
      fieldName,
      item,
      assetRef
    );
  };

  for (const item of neededItems) {
    const assetRef = assetIdByFilename.get(item.filename);
    addSingletonField(item.targetSanityDoc, item.targetField, item, assetRef);
    if (Array.isArray(item.additionalTargets)) {
      for (const extra of item.additionalTargets) {
        addSingletonField(extra.targetSanityDoc, extra.targetField, item, assetRef);
      }
    }
  }

  // Add hoursNutritionPage.mealGallery (up to 3 contentImage items)
  const mealGalleryItems = neededItems
    .filter((item) => item.mealGalleryOrder != null)
    .sort((a, b) => a.mealGalleryOrder - b.mealGalleryOrder)
    .slice(0, 3);

  if (mealGalleryItems.length > 0) {
    if (!singletonPatches.has("hoursNutritionPage")) {
      singletonPatches.set("hoursNutritionPage", {});
    }
    singletonPatches.get("hoursNutritionPage").mealGallery = mealGalleryItems.map((item) => ({
      _type: "contentImage",
      _key: deterministicKey(`meal-gallery-${item.filename}`),
      isDecorative: false,
      altText: item.alt,
      caption: clampCaption(item.caption, 80),
      asset: {
        _type: "reference",
        _ref: assetIdByFilename.get(item.filename),
      },
    }));
  }

  // Add homePage.galleryImages from showOnHomepage items
  const homepageGalleryItems = neededItems
    .filter((item) => item.showOnHomepage)
    .sort((a, b) => (a.homepageDisplayOrder ?? 999) - (b.homepageDisplayOrder ?? 999));

  if (homepageGalleryItems.length > 0) {
    if (!singletonPatches.has("homePage")) {
      singletonPatches.set("homePage", {});
    }
    singletonPatches.get("homePage").galleryImages = homepageGalleryItems.map((item) => ({
      _type: "strictImage",
      _key: deterministicKey(`home-gallery-${item.filename}`),
      altText: item.alt,
      caption: clampCaption(item.caption, 80),
      asset: {
        _type: "reference",
        _ref: assetIdByFilename.get(item.filename),
      },
    }));
  }

  const mutations = [];

  console.log(`\n[2/3] Singleton document patches: ${singletonPatches.size}`);
  for (const [docId, setFields] of singletonPatches.entries()) {
    const fieldNames = Object.keys(setFields);
    console.log(`  - ${docId}: set [${fieldNames.join(", ")}]`);
    mutations.push({
      patch: {
        id: docId,
        set: setFields,
      },
    });
  }

  // 4. Prepare idempotent galleryPhoto documents
  const galleryItems = neededItems
    .filter((item) => item.galleryInclude)
    .sort((a, b) => (a.galleryOrder ?? 999) - (b.galleryOrder ?? 999));

  console.log(`\n[3/3] Idempotent galleryPhoto documents: ${galleryItems.length}`);
  galleryItems.forEach((item, index) => {
    const orderNum = index + 1;
    const docId = `galleryPhoto-curated-${String(orderNum).padStart(2, "0")}`;
    const doc = {
      _id: docId,
      _type: "galleryPhoto",
      internalTitle: item.title,
      image: {
        _type: "strictImage",
        altText: item.alt,
        caption: clampCaption(item.caption, 80),
        asset: {
          _type: "reference",
          _ref: assetIdByFilename.get(item.filename),
        },
      },
      category: item.category,
      showOnHomepage: Boolean(item.showOnHomepage),
      ...(item.showOnHomepage && item.homepageDisplayOrder != null
        ? { homepageDisplayOrder: item.homepageDisplayOrder }
        : {}),
      publicCaption: clampCaption(item.caption, 80),
      displayOrder: orderNum,
    };

    console.log(
      `  - ${docId} (${item.category}${item.showOnHomepage ? `, homepage #${item.homepageDisplayOrder}` : ""}): ${item.filename}`
    );
    mutations.push({ createOrReplace: doc });
  });

  if (dryRun) {
    console.log(
      `\nDry run complete: ${neededItems.length} assets validated, ${mutations.length} mutations ready. Re-run with --execute to apply.`
    );
    return;
  }

  const result = await commitMutations({
    projectId,
    dataset,
    apiVersion,
    token,
    mutations,
  });
  console.log(
    `\nSuccess! Transaction ${result.transactionId} applied ${mutations.length} mutations to ${projectId}/${dataset}.`
  );
}

main().catch((err) => {
  console.error("\nUpload failed:", err);
  process.exit(1);
});
