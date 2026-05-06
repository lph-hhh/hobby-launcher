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

const modules: HobbyModule[] = [
  {
    id: "music-maker",
    title: "音乐制作",
    subtitle: "8 小节 loop、作品复盘、声音实验",
    accent: "amber",
    command: "music.today",
    icon: "music",
    stat: "45 min"
  },
  {
    id: "fitness-plan",
    title: "健身计划",
    subtitle: "训练安排、动作记录、恢复管理",
    accent: "green",
    command: "fitness.today",
    icon: "fitness",
    stat: "4 moves"
  },
  {
    id: "internship-prep",
    title: "实习准备",
    subtitle: "简历、项目、投递、面试节奏",
    accent: "blue",
    command: "intern.today",
    icon: "career",
    stat: "3 tasks"
  },
  {
    id: "daily-planning",
    title: "日常企划",
    subtitle: "每日目标、时间块、复盘与整理",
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
            <span>今日兴趣操作台</span>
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
            placeholder="搜索模块、命令或今天要做的事"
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
