import fs from "node:fs";
import path from "node:path";
import type { RegisteredCommand, RegisteredPlugin } from "./plugin-types";

function readManifest(pluginDir: string): RegisteredPlugin | null {
  const manifestPath = path.join(pluginDir, "plugin.json");

  if (!fs.existsSync(manifestPath)) {
    return null;
  }

  const raw = fs.readFileSync(manifestPath, "utf-8");
  const manifest = JSON.parse(raw) as RegisteredPlugin;

  if (!manifest.id || !manifest.name || !manifest.main || !Array.isArray(manifest.commands)) {
    throw new Error(`Invalid plugin manifest: ${manifestPath}`);
  }

  return {
    ...manifest,
    dir: pluginDir,
    permissions: manifest.permissions ?? [],
    keywords: manifest.keywords ?? []
  };
}

export function scanPlugins(rootDir: string): RegisteredPlugin[] {
  if (!fs.existsSync(rootDir)) {
    fs.mkdirSync(rootDir, { recursive: true });
  }

  return fs
    .readdirSync(rootDir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => readManifest(path.join(rootDir, entry.name)))
    .filter((plugin): plugin is RegisteredPlugin => Boolean(plugin));
}

export function flattenCommands(plugins: RegisteredPlugin[]): RegisteredCommand[] {
  return plugins.flatMap((plugin) =>
    plugin.commands.map((command) => ({
      ...command,
      pluginId: plugin.id,
      pluginName: plugin.name
    }))
  );
}
