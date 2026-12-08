import { spawn } from "node:child_process";
import { once } from "node:events";
import { access, copyFile, cp, mkdir, mkdtemp, rm, symlink } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";

const tooling = fileURLToPath(new URL("../", import.meta.url));
const repository = join(tooling, "..", "..");
const modules = join(tooling, "node_modules");
const next = join(modules, "next", "dist", "bin", "next");

async function run() {
  const { values: { port } } = parseArgs({
    options: { port: { type: "string", default: "8766" } },
  });
  if (!/^\d+$/.test(port) || Number(port) < 1 || Number(port) > 65535) {
    throw new Error("--port must be an integer from 1 to 65535.");
  }

  try {
    await Promise.all([access(next), access(join(modules, "typescript", "package.json"))]);
  } catch {
    throw new Error("Install preview dependencies with npm ci --prefix tooling/react-prototype.");
  }

  // Next's generated files and dev cache must never land in the static site.
  const preview = await mkdtemp(join(tmpdir(), "waterresources-react-map-"));
  try {
    await cp(join(tooling, "preview"), preview, { recursive: true });
    const files = [
      "app/map/page.tsx",
      "components/DataDrivenMap.tsx",
      "public/data/boundaries.geojson",
      "public/data/businessData.json",
    ];
    await Promise.all(["app/map", "components", "public/data"].map(
      dir => mkdir(join(preview, dir), { recursive: true }),
    ));
    await Promise.all(files.map(file => copyFile(join(repository, file), join(preview, file))));
    await symlink(modules, join(preview, "node_modules"), "junction");

    const server = spawn(process.execPath, [
      next, "dev", "--webpack", "--hostname", "127.0.0.1", "--port", port,
    ], {
      cwd: preview,
      env: { ...process.env, NEXT_TELEMETRY_DISABLED: "1" },
      stdio: "inherit",
    });
    let stopping = false;
    const stop = () => {
      if (stopping) return;
      stopping = true;
      server.kill("SIGTERM");
    };
    process.on("SIGINT", stop);
    process.on("SIGTERM", stop);
    try {
      console.log(`React map preview: http://127.0.0.1:${port}/map`);
      const [code] = await once(server, "exit");
      process.exitCode = stopping ? 0 : (code ?? 1);
    } finally {
      process.off("SIGINT", stop);
      process.off("SIGTERM", stop);
    }
  } finally {
    await rm(preview, { recursive: true, force: true });
  }
}

run().catch(error => {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
});
