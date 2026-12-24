import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const projectDirectory = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const publicDirectory = path.join(projectDirectory, "public");
const uploadsDirectory = path.join(publicDirectory, "uploads");
const apiBaseUrl = (process.env.API_BASE_URL ?? process.env.VITE_API_BASE_URL ?? "http://localhost:8081").replace(/\/$/, "");

const response = await fetch(`${apiBaseUrl}/api/portfolio`);
if (!response.ok) {
  throw new Error(`Portfolio export failed (${response.status}) from ${apiBaseUrl}`);
}

const portfolio = await response.json();
await mkdir(uploadsDirectory, { recursive: true });

const assetUrls = new Set();
function collectUploads(value) {
  if (typeof value === "string" && value.startsWith("/uploads/")) {
    assetUrls.add(value);
  } else if (Array.isArray(value)) {
    value.forEach(collectUploads);
  } else if (value && typeof value === "object") {
    Object.values(value).forEach(collectUploads);
  }
}
collectUploads(portfolio);

for (const assetUrl of assetUrls) {
  const assetName = decodeURIComponent(assetUrl.slice("/uploads/".length));
  if (!assetName || path.basename(assetName) !== assetName || assetName.includes("..")) {
    throw new Error(`Unsafe upload path in portfolio data: ${assetUrl}`);
  }

  const assetResponse = await fetch(`${apiBaseUrl}${assetUrl}`);
  if (!assetResponse.ok) {
    throw new Error(`Could not download ${assetUrl} (${assetResponse.status})`);
  }
  await writeFile(path.join(uploadsDirectory, assetName), Buffer.from(await assetResponse.arrayBuffer()));
}

await writeFile(path.join(publicDirectory, "portfolio.json"), `${JSON.stringify(portfolio, null, 2)}\n`, "utf8");
console.log(`Exported portfolio data and ${assetUrls.size} uploaded files from ${apiBaseUrl}`);
