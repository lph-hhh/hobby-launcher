import { contextBridge, ipcRenderer } from "electron";
import type { RegisteredCommand, RegisteredPlugin } from "./plugin-types";

contextBridge.exposeInMainWorld("hobbyLauncher", {
  listPlugins: (): Promise<RegisteredPlugin[]> => ipcRenderer.invoke("plugins:list"),
  listCommands: (): Promise<RegisteredCommand[]> => ipcRenderer.invoke("commands:list"),
  shortcutStatus: (): Promise<{
    primary: string;
    active: string;
    fallback: string;
    registered: boolean;
  }> => ipcRenderer.invoke("shortcut:status"),
  runCommand: (pluginId: string, entry: string): Promise<void> =>
    ipcRenderer.invoke("commands:run", { pluginId, entry }),
  close: (): Promise<void> => ipcRenderer.invoke("app:hide")
});

contextBridge.exposeInMainWorld("hobby", {
  storage: {
    get: (key: string): Promise<unknown> => ipcRenderer.invoke("plugin:storage-get", { key }),
    set: (key: string, value: unknown): Promise<void> =>
      ipcRenderer.invoke("plugin:storage-set", { key, value })
  },
  notification: {
    show: (title: string, body?: string): Promise<void> =>
      ipcRenderer.invoke("plugin:notification-show", { title, body })
  }
});
