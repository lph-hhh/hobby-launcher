# Hobby Launcher

A local-first desktop launcher for building hobbies, with a uTools-style plugin system.

## What Works Now

- Electron desktop shell
- React + TypeScript launcher UI
- `Ctrl + Space` global shortcut
- Local plugin folder scanning
- `plugin.json` manifest support
- Command search and command execution
- Separate plugin windows
- Basic plugin bridge:
  - `window.hobby.storage.get`
  - `window.hobby.storage.set`
  - `window.hobby.notification.show`
- Four built-in modules:
  - Music production
  - Fitness plan
  - Internship prep
  - Daily planning

## Run

Open PowerShell:

```powershell
cd D:\admin\Documents\hobby-launcher
npm run dev
```

The app is a desktop app. Vite may print `http://127.0.0.1:5173`, but that browser page is not the real app.

Use the Electron window, the tray icon, or press:

```text
Ctrl + Space
```

If `Ctrl + Space` is already occupied by the system input method or another app, Hobby Launcher will automatically try:

```text
Ctrl + Shift + Space
```

Search examples:

```text
music
music.today
music.loop
music.review
fitness.today
intern.today
plan.today
```

## Build

```powershell
npm run build
npm start
```

## Plugin Shape

```text
plugins/
  music-maker/
  fitness-plan/
  internship-prep/
  daily-planning/
    plugin.json
    index.html
    style.css
    main.js
```

Example manifest:

```json
{
  "id": "music-maker",
  "name": "Music Practice",
  "version": "0.1.0",
  "main": "index.html",
  "keywords": ["music", "beat", "loop"],
  "commands": [
    {
      "name": "Daily Music Practice",
      "keyword": "music.today",
      "entry": "today",
      "description": "Open today's 45-minute music practice"
    }
  ],
  "permissions": ["storage", "notification"]
}
```

## Next Steps

1. Add SQLite for durable hobby sessions and plugin settings.
2. Add a plugin permission panel.
3. Add a plugin generator command.
4. Add local zip plugin installation.
5. Add richer plugin result views: lists, forms, actions.
