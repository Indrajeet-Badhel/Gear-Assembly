const fs = require("node:fs");

for (const lockfile of ["package-lock.json", "yarn.lock"]) {
  try {
    fs.rmSync(lockfile, { force: true });
  } catch {
    // Best effort cleanup only. The package-manager check below is the guard.
  }
}

const userAgent = process.env.npm_config_user_agent || "";

if (!userAgent.startsWith("pnpm/")) {
  console.error("Use pnpm for this workspace. Run: corepack enable && pnpm install");
  process.exit(1);
}
