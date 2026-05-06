# Module Pipeline

This document records the product habits and implementation patterns used for the Music Production module, so future modules can be built with the same logic.

## Product Principle

Each module should create fast positive feedback.

The user should not open a module and feel that they are entering a large management system. They should immediately know:

```text
What should I do today?
How long should it take?
What tool do I need?
What should I produce?
How do I record progress?
What is the next small step?
```

The module should favor action over theory. Theory appears only when it supports today's task.

## Core Shape

Every serious hobby module should follow this structure:

```text
1. Sprint timeline
2. Node preview
3. Detailed daily guide
4. Output requirement
5. Reflection questions
6. Resource links
7. Notes and completion state
```

For the Music Production module, this became:

```text
14-day roadmap
Day node hover preview
Click node to open detailed day content
Daily goals / tools / steps / deliverables / review / resources
Daily notes
Mark complete
Progress persistence through window.hobby.storage
```

## Timeline Pattern

Use a visible roadmap instead of a plain list when the module is about multi-day learning.

Good:

```text
Day 1 -- Day 2 -- Day 3 -- ... -- Day 14
```

Each node should support:

```text
Hover: show short preview
Click: open full detail
Active state: current day
Done state: completed day
```

Avoid:

```text
Long sidebar list with no sense of journey
Large text dump before the user acts
Too many nested menus
```

## Daily Node Template

Each day should include these fields:

```text
title
promise
goals
tools
steps
deliverables
review
resources
```

Field meanings:

```text
title: What this day is about.
promise: The emotional / practical payoff for completing the day.
goals: 2-4 concrete targets.
tools: Tools or concepts the user touches today.
steps: Ordered execution guide.
deliverables: Files, notes, records, or proof of completion.
review: Questions that convert action into learning.
resources: Official or stable references.
```

The most important field is `deliverables`. A day is complete only when the user produces something visible or audible.

## Content Granularity

Each day should be detailed enough to start immediately, but not so long that it becomes a lesson.

Good daily steps:

```text
1. Open DAW and set BPM to 80-100.
2. Create Drums / Bass / Chords / Melody tracks.
3. Add a simple kick + snare pattern.
4. Export 20-30 seconds.
```

Bad daily steps:

```text
Learn rhythm theory.
Study all drum programming techniques.
Understand mixing.
```

Use verbs that lead to action:

```text
open
create
choose
write
export
record
compare
revise
```

## Positive Feedback Rules

Every module should contain short loops of completion.

For Music Production:

```text
Daily: export one audio result.
Weekly: finish multiple small pieces.
Sprint: complete one shareable piece.
```

Equivalent examples:

```text
Fitness: complete today's workout and log weight / reps / energy.
Internship: improve one resume bullet or submit three applications.
Daily planning: finish top priority and write tomorrow's first step.
```

The module should make rough completion feel better than perfect non-completion.

## Resource Rules

Use stable references first:

```text
Official docs
Official tutorials
Long-lived educational sites
Well-known free resource libraries
```

For Music Production, preferred references:

```text
Ableton Learning Music
Ableton Live Manual
FL Studio Manual
Freesound
Looperman
BandLab Blog
Splice Blog / Sounds
Hooktheory Trends
```

Avoid building a module around fragile links such as random short videos unless the user explicitly asks.

Resource cards should explain why the link matters:

```text
title
description
url
```

## UI Pattern

Use a focused desktop-tool feel.

Preferred layout:

```text
Hero summary
Progress controls
Roadmap timeline
Detail content
Notes and completion action
```

For roadmap modules:

```text
Top: module name and sprint goal
Second row: previous / progress / next
Third row: horizontal roadmap nodes
Main area: selected node detail
Bottom: notes + mark complete
```

Do not make the module look like a marketing page.

Avoid:

```text
Huge hero-only layouts
Decorative sections without actions
Cards nested inside cards
Overly round controls
Long instruction paragraphs before controls
```

## Interaction Pattern

The Music module uses:

```text
currentDayIndex
completedDays
notesByDay
```

Persist state through:

```js
window.hobby.storage.set("music.timeline", {
  currentDayIndex,
  completedDays: [...completedDays],
  notesByDay
});
```

Future modules should use their own namespace:

```text
fitness.timeline
internship.timeline
planning.timeline
```

Keep plugin data local-first. Do not require sign-in or cloud sync for the core loop.

## Implementation Notes

Static plugin structure:

```text
plugins/{module-id}/
  plugin.json
  index.html
  style.css
  main.js
```

Manifest should expose commands that map to daily actions:

```json
{
  "commands": [
    {
      "name": "今日音乐练习",
      "keyword": "music.today",
      "entry": "today"
    }
  ]
}
```

The launcher card should open the most useful daily command, not the settings page.

## Reuse Checklist

When creating a new module, answer these before writing UI:

```text
What is the sprint length?
What is the final proof of progress?
What does the user do on Day 1?
What is the smallest daily output?
What tools must the user touch?
What should be avoided early?
What references are stable enough to include?
What state must be persisted?
```

Then create:

```text
timeline data
roadmap UI
detail renderer
notes persistence
completion action
resource cards
```

## Module-Specific Adaptation

Music Production:

```text
Sprint: 14 days
Daily output: audio export
Final output: 60-90 second piece
Core tools: DAW, piano roll, drums, bass, chords, melody, arrangement, rough mix
```

Fitness:

```text
Sprint: 14 or 28 days
Daily output: workout log
Final output: stable weekly routine
Core tools: exercise library, sets/reps/weight, RPE, recovery check
```

Internship Prep:

```text
Sprint: 14 days
Daily output: resume bullet, application, interview answer, project note
Final output: ready resume + project pitch + application tracker
Core tools: resume, portfolio, job tracker, interview practice
```

Daily Planning:

```text
Sprint: 7 or 14 days
Daily output: top three plan + evening review
Final output: repeatable daily operating rhythm
Core tools: time blocks, inbox capture, priority selection, review
```

## Tone

The module should feel like a calm coach:

```text
Concrete
Encouraging
Action-first
Low shame
High momentum
```

Use language that makes completion approachable:

```text
Rough is fine.
Export anyway.
Only improve one thing.
Today's win is a finished artifact.
```

