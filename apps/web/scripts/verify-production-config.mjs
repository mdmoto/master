import { existsSync, readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const webRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const headersPath = resolve(webRoot, "public/_headers");

if (!existsSync(headersPath)) {
  console.error("Missing public/_headers for Cloudflare Pages deployment.");
  process.exitCode = 1;
} else {
  const headers = readFileSync(headersPath, "utf8");
  if (!headers.includes("Content-Security-Policy")) {
    console.error("public/_headers missing Content-Security-Policy.");
    process.exitCode = 1;
  } else {
    console.log("Academic Cloudflare Pages configuration verified.");
  }
}
