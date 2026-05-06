import path from "node:path";
import fs from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";
import { app, BrowserWindow, globalShortcut, ipcMain, Menu, nativeImage, Notification, Tray } from "electron";
import { flattenCommands, scanPlugins } from "./plugin-registry";
import type { RegisteredPlugin } from "./plugin-types";

let launcherWindow: BrowserWindow | null = null;
let pluginWindow: BrowserWindow | null = null;
let tray: Tray | null = null;
let plugins: RegisteredPlugin[] = [];
let shortcutStatus = {
  primary: "Ctrl+Space",
  active: "",
  fallback: "Ctrl+Shift+Space",
  registered: false
};

const isDev = process.argv.includes("--dev");
const shouldShowOnStart = process.argv.includes("--show");
const devServerUrl = "http://127.0.0.1:5173";

function getPluginsDir() {
  return path.join(app.getAppPath(), "plugins");
}

async function waitForDevServer() {
  for (let attempt = 0; attempt < 80; attempt += 1) {
    try {
      const response = await fetch(devServerUrl);
      if (response.ok) {
        return;
      }
    } catch {
      // Vite is still starting.
    }

    await new Promise((resolve) => setTimeout(resolve, 250));
  }

  throw new Error(`Dev server did not start: ${devServerUrl}`);
}

async function createLauncherWindow() {
  launcherWindow = new BrowserWindow({
    width: 920,
    height: 680,
    show: false,
    frame: false,
    resizable: false,
    movable: true,
    minimizable: false,
    maximizable: false,
    fullscreenable: false,
    alwaysOnTop: true,
    hasShadow: true,
    transparent: true,
    backgroundColor: "#00000000",
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      contextIsolation: true,
      nodeIntegration: false
    }
  });

  launcherWindow.once("ready-to-show", () => {
    if (isDev || shouldShowOnStart) {
      showLauncher();
    }
  });

  if (isDev) {
    await waitForDevServer();
    await launcherWindow.loadURL(devServerUrl);
  } else {
    await launcherWindow.loadFile(path.join(app.getAppPath(), "dist", "index.html"));
  }

  launcherWindow.on("blur", () => {
    launcherWindow?.hide();
  });
}

function toggleLauncher() {
  if (!launcherWindow) {
    return;
  }

  if (launcherWindow.isVisible()) {
    launcherWindow.hide();
    return;
  }

  launcherWindow.center();
  launcherWindow.show();
  launcherWindow.focus();
}

function showLauncher() {
  if (!launcherWindow) {
    return;
  }

  launcherWindow.center();
  launcherWindow.show();
  launcherWindow.focus();
}

function registerLauncherShortcut() {
  const primaryRegistered = globalShortcut.register(shortcutStatus.primary, toggleLauncher);

  if (primaryRegistered) {
    shortcutStatus = {
      ...shortcutStatus,
      active: shortcutStatus.primary,
      registered: true
    };
    return;
  }

  const fallbackRegistered = globalShortcut.register(shortcutStatus.fallback, toggleLauncher);
  shortcutStatus = {
    ...shortcutStatus,
    active: fallbackRegistered ? shortcutStatus.fallback : "",
    registered: fallbackRegistered
  };
}

function createTray() {
  const icon = nativeImage.createFromDataURL(
    "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 16 16'><rect width='16' height='16' rx='4' fill='%23171a20'/><path d='M4 4h8v2H6v2h5v2H6v2h6v2H4z' fill='%23ffd166'/></svg>"
  );

  tray = new Tray(icon);
  tray.setToolTip("Hobby Launcher");
  tray.setContextMenu(
    Menu.buildFromTemplate([
      { label: "Show Launcher", click: showLauncher },
      { label: `Shortcut: ${shortcutStatus.active || "not registered"}`, enabled: false },
      { type: "separator" },
      { label: "Quit", click: () => app.quit() }
    ])
  );
  tray.on("click", showLauncher);
}

function openPlugin(pluginId: string, entry: string) {
  const plugin = plugins.find((item) => item.id === pluginId);

  if (!plugin) {
    throw new Error(`Plugin not found: ${pluginId}`);
  }

  pluginWindow?.close();
  pluginWindow = new BrowserWindow({
    width: 860,
    height: 640,
    title: plugin.name,
    backgroundColor: "#101216",
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      contextIsolation: true,
      nodeIntegration: false
    }
  });

  const pluginUrl = pathToFileURL(path.join(plugin.dir, plugin.main));
  pluginUrl.searchParams.set("entry", entry);
  pluginWindow.loadURL(pluginUrl.toString());
  launcherWindow?.hide();
}

function getPluginIdFromUrl(url: string) {
  if (!url.startsWith("file://")) {
    return null;
  }

  const filePath = fileURLToPath(url);
  const plugin = plugins.find((item) => filePath.startsWith(item.dir));
  return plugin?.id ?? null;
}

function getPluginStorePath(pluginId: string) {
  const storeDir = path.join(app.getPath("userData"), "plugin-data");
  fs.mkdirSync(storeDir, { recursive: true });
  return path.join(storeDir, `${pluginId}.json`);
}

function getSenderUrl(event: Electron.IpcMainInvokeEvent) {
  return event.senderFrame?.url ?? event.sender.getURL();
}

function readPluginStore(pluginId: string) {
  const storePath = getPluginStorePath(pluginId);

  if (!fs.existsSync(storePath)) {
    return {} as Record<string, unknown>;
  }

  return JSON.parse(fs.readFileSync(storePath, "utf-8")) as Record<string, unknown>;
}

function writePluginStore(pluginId: string, value: Record<string, unknown>) {
  fs.writeFileSync(getPluginStorePath(pluginId), JSON.stringify(value, null, 2));
}

app.whenReady().then(async () => {
  plugins = scanPlugins(getPluginsDir());
  await createLauncherWindow();
  registerLauncherShortcut();
  createTray();

  ipcMain.handle("shortcut:status", () => shortcutStatus);
  ipcMain.handle("plugins:list", () => plugins);
  ipcMain.handle("commands:list", () => flattenCommands(plugins));
  ipcMain.handle("commands:run", (_event, payload: { pluginId: string; entry: string }) => {
    openPlugin(payload.pluginId, payload.entry);
  });
  ipcMain.handle("app:hide", () => launcherWindow?.hide());
  ipcMain.handle("plugin:storage-get", (event, payload: { key: string }) => {
    const pluginId = getPluginIdFromUrl(getSenderUrl(event));
    if (!pluginId) {
      return null;
    }

    return readPluginStore(pluginId)[payload.key] ?? null;
  });
  ipcMain.handle("plugin:storage-set", (event, payload: { key: string; value: unknown }) => {
    const pluginId = getPluginIdFromUrl(getSenderUrl(event));
    if (!pluginId) {
      return;
    }

    const store = readPluginStore(pluginId);
    store[payload.key] = payload.value;
    writePluginStore(pluginId, store);
  });
  ipcMain.handle("plugin:notification-show", (event, payload: { title: string; body?: string }) => {
    const pluginId = getPluginIdFromUrl(getSenderUrl(event));
    if (!pluginId || !Notification.isSupported()) {
      return;
    }

    new Notification({ title: payload.title, body: payload.body }).show();
  });
});

app.on("will-quit", () => {
  globalShortcut.unregisterAll();
});
