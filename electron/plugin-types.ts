export type PluginCommand = {
  name: string;
  keyword: string;
  entry: string;
  description?: string;
};

export type PluginManifest = {
  id: string;
  name: string;
  version: string;
  main: string;
  keywords: string[];
  commands: PluginCommand[];
  permissions?: string[];
};

export type RegisteredPlugin = PluginManifest & {
  dir: string;
};

export type RegisteredCommand = PluginCommand & {
  pluginId: string;
  pluginName: string;
};
