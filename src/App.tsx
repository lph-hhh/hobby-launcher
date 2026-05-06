import { useEffect, useMemo, useState } from "react";
import { Clock3, Music2, Puzzle, Search } from "lucide-react";
import type { RegisteredCommand } from "../electron/plugin-types";

type ShortcutStatus = {
  primary: string;
  active: string;
  fallback: string;
  registered: boolean;
};

function scoreCommand(command: RegisteredCommand, query: string) {
  const text = `${command.name} ${command.keyword} ${command.pluginName} ${command.description ?? ""}`.toLowerCase();
  const normalized = query.trim().toLowerCase();

  if (!normalized) {
    return 1;
  }

  if (command.keyword.toLowerCase() === normalized) {
    return 100;
  }

  if (text.includes(normalized)) {
    return 50;
  }

  return 0;
}

export function App() {
  const [query, setQuery] = useState("");
  const [commands, setCommands] = useState<RegisteredCommand[]>([]);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [shortcutStatus, setShortcutStatus] = useState<ShortcutStatus | null>(null);
  const isElectron = Boolean(window.hobbyLauncher);

  useEffect(() => {
    if (!isElectron) {
      return;
    }

    window.hobbyLauncher.listCommands().then(setCommands);
    window.hobbyLauncher.shortcutStatus().then(setShortcutStatus);
  }, [isElectron]);

  const filteredCommands = useMemo(() => {
    return commands
      .map((command) => ({ command, score: scoreCommand(command, query) }))
      .filter((item) => item.score > 0)
      .sort((a, b) => b.score - a.score)
      .map((item) => item.command);
  }, [commands, query]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  function runSelected() {
    const command = filteredCommands[selectedIndex];
    if (command) {
      window.hobbyLauncher.runCommand(command.pluginId, command.entry);
    }
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setSelectedIndex((index) => Math.min(index + 1, filteredCommands.length - 1));
    }

    if (event.key === "ArrowUp") {
      event.preventDefault();
      setSelectedIndex((index) => Math.max(index - 1, 0));
    }

    if (event.key === "Enter") {
      runSelected();
    }

    if (event.key === "Escape") {
      window.hobbyLauncher.close();
    }
  }

  if (!isElectron) {
    return (
      <main className="launcher">
        <section className="searchPanel">
          <div className="brandRow">
            <div className="brandMark">
              <Puzzle size={19} />
            </div>
            <div>
              <h1>Hobby Launcher</h1>
              <p>Desktop app required</p>
            </div>
          </div>

          <div className="emptyState">
            <strong>Launch with Electron</strong>
            <p>Run npm run dev in PowerShell. The real launcher is the desktop window; use Ctrl + Space to summon it.</p>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="launcher">
      <section className="searchPanel">
        <div className="brandRow">
          <div className="brandMark">
            <Puzzle size={19} />
          </div>
          <div>
            <h1>Hobby Launcher</h1>
            <p>{shortcutStatus?.active || "Shortcut unavailable"}</p>
          </div>
        </div>

        {shortcutStatus && !shortcutStatus.registered ? (
          <div className="shortcutWarning">
            Ctrl + Space is already taken by another app. Use the tray icon to show Hobby Launcher.
          </div>
        ) : null}

        {shortcutStatus && shortcutStatus.registered && shortcutStatus.active !== shortcutStatus.primary ? (
          <div className="shortcutWarning">
            Ctrl + Space is busy, so Hobby Launcher is using {shortcutStatus.active}.
          </div>
        ) : null}

        <label className="searchBox">
          <Search size={22} />
          <input
            autoFocus
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Search plugins, commands, or hobbies"
          />
        </label>

        <div className="commandList">
          {filteredCommands.map((command, index) => (
            <button
              className={index === selectedIndex ? "command active" : "command"}
              key={`${command.pluginId}:${command.entry}`}
              onMouseEnter={() => setSelectedIndex(index)}
              onClick={() => window.hobbyLauncher.runCommand(command.pluginId, command.entry)}
            >
              <span className="commandIcon">
                {command.pluginId.includes("music") ? <Music2 size={20} /> : <Clock3 size={20} />}
              </span>
              <span className="commandCopy">
                <strong>{command.name}</strong>
                <small>
                  {command.pluginName} / {command.keyword}
                </small>
              </span>
            </button>
          ))}
        </div>
      </section>
    </main>
  );
}
