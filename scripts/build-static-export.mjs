import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const rootDir = process.cwd();
const outDir = path.join(rootDir, "out");
const nextCli = path.join(
  rootDir,
  "node_modules",
  "next",
  "dist",
  "bin",
  "next",
);

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "/affan-portfolio";
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://avain22.github.io/affan-portfolio";

const result = spawnSync(process.execPath, [nextCli, "build"], {
  cwd: rootDir,
  stdio: "inherit",
  env: {
    ...process.env,
    STATIC_EXPORT: "true",
    NEXT_PUBLIC_STATIC_EXPORT: "true",
    NEXT_PUBLIC_BASE_PATH: basePath,
    NEXT_PUBLIC_SITE_URL: siteUrl,
  },
});

if (result.status !== 0) {
  process.exit(result.status ?? 1);
}

if (fs.existsSync(outDir)) {
  // Prevent GitHub Pages Jekyll from ignoring `_next/` static asset folders
  fs.writeFileSync(path.join(outDir, ".nojekyll"), "");
}
