import type { RegisteredCommand, RegisteredPlugin } from "../electron/plugin-types";

declare global {
  interface Window {
    hobbyLauncher: {
      listPlugins: () => Promise<RegisteredPlugin[]>;
      listCommands: () => Promise<RegisteredCommand[]>;
      shortcutStatus: () => Promise<{
        primary: string;
        active: string;
        fallback: string;
        registered: boolean;
      }>;
      runCommand: (pluginId: string, entry: string) => Promise<void>;
      close: () => Promise<void>;
    };
    hobby: {
      storage: {
        get: (key: string) => Promise<unknown>;
        set: (key: string, value: unknown) => Promise<void>;
      };
      notification: {
        show: (title: string, body?: string) => Promise<void>;
      };
    };
  }
}
