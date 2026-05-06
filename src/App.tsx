import { useEffect, useMemo, useState } from "react";
import {
  BriefcaseBusiness,
  CalendarCheck2,
  Clock3,
  Dumbbell,
  Music2,
  Puzzle,
  Search,
  Sparkles
} from "lucide-react";
import type { RegisteredCommand } from "../electron/plugin-types";

type ShortcutStatus = {
  primary: string;
  active: string;
  fallback: string;
  registered: boolean;
};

type HobbyModule = {
  id: string;
  title: string;
  subtitle: string;
  accent: string;
  command: string;
  icon: "music" | "fitness" | "career" | "plan";
  stat: string;
};

const todayLabel = "\u4eca\u65e5\u5174\u8da3\u64cd\u4f5c\u53f0";
const searchPlaceholder = "\u641c\u7d22\u6a21\u5757\u3001\u547d\u4ee4\u6216\u4eca\u5929\u8981\u505a\u7684\u4e8b";

const modules: HobbyModule[] = [
  {
    id: "music-maker",
    title: "\u97f3\u4e50\u5236\u4f5c",
    subtitle: "8 \u5c0f\u8282 loop, \u4f5c\u54c1\u590d\u76d8, \u58f0\u97f3\u5b9e\u9a8c",
    accent: "amber",
    command: "music.today",
    icon: "music",
    stat: "45 min"
  },
  {
    id: "fitness-plan",
    title: "\u5065\u8eab\u8ba1\u5212",
    subtitle: "\u8bad\u7ec3\u5b89\u6392, \u52a8\u4f5c\u8bb0\u5f55, \u6062\u590d\u7ba1\u7406",
    accent: "green",
    command: "fitness.today",
    icon: "fitness",
    stat: "4 moves"
  },
  {
    id: "internship-prep",
    title: "\u5b9e\u4e60\u51c6\u5907",
    subtitle: "\u7b80\u5386, \u9879\u76ee, \u6295\u9012, \u9762\u8bd5\u8282\u594f",
    accent: "blue",
    command: "intern.today",
    icon: "career",
    stat: "3 tasks"
  },
  {
    id: "daily-planning",
    title: "\u65e5\u5e38\u4f01\u5212",
    subtitle: "\u6bcf\u65e5\u76ee\u6807, \u65f6\u95f4\u5757, \u590d\u76d8\u4e0e\u6574\u7406",
    accent: "rose",
    command: "plan.today",
    icon: "plan",
    stat: "1 day"
  }
];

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

function ModuleIcon({ type }: { type: HobbyModule["icon"] }) {
  if (type === "music") {
    return <Music2 size={22} />;
  }

  if (type === "fitness") {
    return <Dumbbell size={22} />;
  }

  if (type === "career") {
    return <BriefcaseBusiness size={22} />;
  }

  return <CalendarCheck2 size={22} />;
}

function CommandIcon({ pluginId }: { pluginId: string }) {
  const module = modules.find((item) => item.id === pluginId);

  if (module) {
    return <ModuleIcon type={module.icon} />;
  }

  return <Clock3 size={20} />;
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

  function runModule(module: HobbyModule) {
    const command = commands.find((item) => item.keyword === module.command);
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
        <section className="shell">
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
            <p>Run npm run dev in PowerShell. The real launcher is the desktop window.</p>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="launcher">
      <section className="shell">
        <div className="topBar">
          <div className="brandRow">
            <div className="brandMark">
              <Puzzle size={19} />
            </div>
            <div>
              <h1>Hobby Launcher</h1>
              <p>{shortcutStatus?.active || "Shortcut unavailable"}</p>
            </div>
          </div>
          <div className="todayBadge">
            <Sparkles size={16} />
            <span>{todayLabel}</span>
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
            placeholder={searchPlaceholder}
          />
        </label>

        <div className="moduleGrid">
          {modules.map((module) => (
            <button className={`moduleCard ${module.accent}`} key={module.id} onClick={() => runModule(module)}>
              <span className="moduleIcon">
                <ModuleIcon type={module.icon} />
              </span>
              <span className="moduleBody">
                <strong>{module.title}</strong>
                <small>{module.subtitle}</small>
              </span>
              <span className="moduleStat">{module.stat}</span>
            </button>
          ))}
        </div>

        <div className="commandSection">
          <div className="sectionHeader">
            <span>Commands</span>
            <small>{filteredCommands.length} available</small>
          </div>

          <div className="commandList">
            {filteredCommands.map((command, index) => (
              <button
                className={index === selectedIndex ? "command active" : "command"}
                key={`${command.pluginId}:${command.entry}`}
                onMouseEnter={() => setSelectedIndex(index)}
                onClick={() => window.hobbyLauncher.runCommand(command.pluginId, command.entry)}
              >
                <span className="commandIcon">
                  <CommandIcon pluginId={command.pluginId} />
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
        </div>
      </section>
    </main>
  );
}
