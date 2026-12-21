import { spawnSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

const pagePath = path.join(process.cwd(), "src/app/projects/[slug]/page.tsx");
const githubPages = process.env.GITHUB_PAGES === "true";
let original = null;

function restore() {
  if (original != null) {
    writeFileSync(pagePath, original);
    original = null;
  }
}

process.on("exit", restore);
process.on("SIGINT", () => {
  restore();
  process.exit(1);
});
process.on("SIGTERM", () => {
  restore();
  process.exit(1);
});

if (githubPages) {
  original = readFileSync(pagePath, "utf8");
  if (!original.includes("export const instant = false;")) {
    console.error("Project page is missing instant = false. Refusing to rewrite it for the Pages build.");
    process.exit(1);
  }
  if (original.includes("export const dynamicParams")) {
    console.error("Project page already exports dynamicParams. Remove it so local dev can keep cacheComponents.");
    process.exit(1);
  }

  // Static export cannot use cacheComponents, and `instant` is only valid with it.
  // `dynamicParams` is the opposite: it is rejected while cacheComponents is on,
  // and static export needs it off. Apply both only for this build, then restore.
  const patched = original.replace(
    /[ \t]*export const instant = false;\r?\n/,
    "export const dynamicParams = false;\n",
  );
  writeFileSync(pagePath, patched);
}

const command = process.platform === "win32" ? "npx.cmd" : "npx";
const result = spawnSync(command, ["next", "build"], {
  stdio: "inherit",
  env: process.env,
  shell: process.platform === "win32",
});

restore();
process.exit(result.status ?? 1);
