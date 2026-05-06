const storageKey = "planning.timeline";

const references = [
  ["Todoist productivity methods", "Practical planning methods and priority ideas.", "https://todoist.com/productivity-methods"],
  ["Getting Things Done", "Capture and clarify workflow reference.", "https://gettingthingsdone.com/"],
  ["Pomodoro Technique", "Simple timed focus loop.", "https://www.pomodorotechnique.com/"],
  ["Google Calendar Help", "Reference for time blocks and calendar use.", "https://support.google.com/calendar/"]
];

const rawDays = [
  ["Baseline day map", "See where today actually goes before redesigning it.", ["Write today's fixed commitments.", "Pick one must-do task.", "Create a simple inbox."], ["Calendar", "Inbox", "Top priority"], ["List fixed commitments.", "Write one must-do.", "Create an inbox note.", "Capture loose tasks.", "Do one 25-minute focus block."], ["Baseline day map", "One completed focus block"], ["What time disappeared?", "What task mattered most?"]],
  ["Top three planning", "Reduce the day to a small, visible plan.", ["Choose top 3 tasks.", "Make task 1 concrete.", "Protect one focus block."], ["Top 3", "Focus block", "Task wording"], ["Brain dump tasks.", "Choose top 3.", "Rewrite task 1 as an action.", "Schedule one block.", "Review at night."], ["Top 3 plan", "Evening review"], ["Did top 3 reduce stress?", "Was task 1 specific enough?"]],
  ["Time block setup", "Give important work a place on the day.", ["Create 3 time blocks.", "Include recovery.", "Respect realistic energy."], ["Calendar", "Time block", "Energy"], ["Mark fixed time.", "Add focus block.", "Add hobby or training block.", "Add rest block.", "Leave buffer."], ["Time-blocked day"], ["Which block worked?", "Where did the plan overfit?"]],
  ["Inbox capture", "Stop random thoughts from hijacking focus.", ["Create one capture place.", "Capture without sorting.", "Process once."], ["Inbox", "Capture", "Clarify"], ["Pick one inbox.", "Capture every loose thought.", "Do not act immediately.", "Process for 10 minutes.", "Delete, defer, or schedule."], ["Processed inbox"], ["What kept interrupting you?", "What can be ignored?"]],
  ["Evening review v1", "Close the day with learning instead of guilt.", ["Write completed work.", "Name one blocker.", "Choose tomorrow's first step."], ["Review", "Blocker", "Next step"], ["Open notes.", "Write completed items.", "Write one blocker.", "Write one lesson.", "Write tomorrow's first step."], ["Evening review"], ["What did you actually finish?", "What should start tomorrow?"]],
  ["Morning launch ritual", "Make starting easier than deciding.", ["Open plan in 2 minutes.", "Start first block.", "Avoid replanning."], ["Morning ritual", "First block", "Friction"], ["Open yesterday's first step.", "Set timer.", "Start before checking feeds.", "Work 25 minutes.", "Write what helped."], ["Morning ritual note"], ["What delayed starting?", "What made starting easier?"]],
  ["Week 1 review", "Turn experiments into a lightweight system.", ["Review six days.", "Keep useful parts.", "Remove heavy parts."], ["Weekly review", "System trim", "Next week"], ["Read notes.", "List 3 wins.", "List 2 frictions.", "Choose one planning rule.", "Plan tomorrow."], ["Week 1 review"], ["What should stay?", "What should be removed?"]],
  ["Energy-aware planning", "Plan around your real energy, not fantasy energy.", ["Map high/low energy.", "Place hard work earlier.", "Protect recovery."], ["Energy map", "Task matching", "Recovery"], ["Mark high-energy hours.", "Place hardest task there.", "Move admin to low-energy time.", "Add rest.", "Review accuracy."], ["Energy map"], ["When were you sharpest?", "What task was misplaced?"]],
  ["Hobby integration", "Connect daily planning to music, fitness, and internship work.", ["Schedule one hobby block.", "Define its output.", "Log completion."], ["Hobby block", "Output", "Review"], ["Pick one hobby.", "Write a tiny output.", "Schedule 30-60 minutes.", "Do it.", "Log artifact or result."], ["Hobby block log"], ["Which hobby needs more protection?", "Was the output small enough?"]],
  ["Anti-overload day", "Make the system survive busy days.", ["Create a minimum viable day.", "Use one block only.", "Keep review."], ["Minimum day", "Fallback plan", "Recovery"], ["Choose one must-do.", "Cancel or defer low-value tasks.", "Do one focus block.", "Capture the rest.", "Write review."], ["Minimum viable day plan"], ["What mattered under pressure?", "What can be safely deferred?"]],
  ["Project planning slice", "Break one larger project into visible next actions.", ["Choose one project.", "Define outcome.", "Create 5 next actions."], ["Project slice", "Next action", "Milestone"], ["Pick a project.", "Write desired outcome.", "List blockers.", "Write 5 next actions.", "Schedule the first."], ["Project action list"], ["Is the next action physical and clear?", "What blocker remains?"]],
  ["Calendar and inbox cleanup", "Reduce stale commitments and old noise.", ["Review calendar.", "Process inbox.", "Remove or schedule stale items."], ["Calendar", "Inbox", "Cleanup"], ["Scan next 7 days.", "Move unrealistic blocks.", "Process inbox.", "Archive stale tasks.", "Write one clean list."], ["Cleaned calendar/inbox"], ["What was outdated?", "What needs a real slot?"]],
  ["Design your weekly cadence", "Turn daily planning into a repeatable week.", ["Pick planning times.", "Set review cadence.", "Define module slots."], ["Weekly cadence", "Review", "Module slots"], ["Choose weekly review time.", "Choose daily planning time.", "Place music/fitness/intern slots.", "Add buffer.", "Save cadence."], ["Weekly cadence"], ["Does the cadence fit your life?", "Where is it too ambitious?"]],
  ["Final daily OS", "Leave with a planning system you can actually keep.", ["Finalize daily template.", "Finalize weekly review.", "Choose tomorrow's first step."], ["Template", "Weekly review", "Next step"], ["Write daily template.", "Write weekly review prompts.", "Review 14 days.", "Keep the smallest useful system.", "Plan tomorrow."], ["Daily OS template", "Next step"], ["What changed in your days?", "What is the minimum system to keep?"]]
];

const timeline = rawDays.map((item, index) => ({ day: index + 1, title: item[0], promise: item[1], goals: item[2], tools: item[3], steps: item[4], deliverables: item[5], review: item[6], resources: references }));

let currentDayIndex = 0;
let completedDays = new Set();
const notesByDay = {};
const loopProgressByDay = {};
const $ = (selector) => document.querySelector(selector);
const timelineEl = $("#timeline");
const notesEl = $("#notes");
const learnMakeLoopsEl = $("#learnMakeLoops");

function renderList(selector, items) {
  const root = $(selector);
  root.innerHTML = "";
  items.forEach((item) => {
    const el = document.createElement("li");
    el.textContent = item;
    root.appendChild(el);
  });
}

function renderResources(resources) {
  const root = $("#resources");
  root.innerHTML = "";
  resources.forEach(([title, description, url]) => {
    const card = document.createElement("div");
    card.className = "resource";
    card.innerHTML = `<a href="${url}" target="_blank" rel="noreferrer">${title}</a><p>${description}</p>`;
    root.appendChild(card);
  });
}

function createLearnMakeLoops(item) {
  return [
    ["Loop 1: Plan the move", item.goals[0], `Read ${item.resources[0][0]} for one relevant idea.`, item.steps[0], item.review[0], "Write what this changes in today's plan."],
    ["Loop 2: Execute one block", item.tools.slice(0, 2).join(" / "), "Check the method only enough to start.", item.steps[1] || item.steps[0], item.review[1] || item.review[0], "Write the friction you noticed."],
    ["Loop 3: Review and adjust", item.deliverables[0], "Stop planning and inspect the result.", item.steps[item.steps.length - 1], `Confirm you created: ${item.deliverables[0]}.`, "Write tomorrow's first step."]
  ].map(([title, purpose, learn, make, check, note]) => ({ title, purpose, learn, make, check, note }));
}

function saveState() {
  window.hobby?.storage.set(storageKey, { currentDayIndex, completedDays: [...completedDays], notesByDay, loopProgressByDay });
}

function renderLearnMakeLoops(item) {
  const progress = loopProgressByDay[item.day] || {};
  learnMakeLoopsEl.innerHTML = "";
  createLearnMakeLoops(item).forEach((loop, loopIndex) => {
    const card = document.createElement("div");
    card.className = "loopCard";
    card.innerHTML = `<div class="loopTitle"><strong>${loop.title}</strong><small>${loop.purpose}</small></div><div class="loopSteps"></div>`;
    const steps = card.querySelector(".loopSteps");
    [["learn", "Learn", loop.learn], ["make", "Act", loop.make], ["check", "Check", loop.check], ["note", "Note", loop.note]].forEach(([stepKey, label, copy]) => {
      const key = `${item.day}:${loopIndex}:${stepKey}`;
      const isDone = Boolean(progress[key]);
      const step = document.createElement("label");
      step.className = `loopCheck${isDone ? " done" : ""}`;
      step.innerHTML = `<input type="checkbox" ${isDone ? "checked" : ""} /><b>${label}</b><span>${copy}</span>`;
      const input = step.querySelector("input");
      input.addEventListener("change", () => {
        loopProgressByDay[item.day] = loopProgressByDay[item.day] || {};
        loopProgressByDay[item.day][key] = input.checked;
        step.classList.toggle("done", input.checked);
        saveState();
      });
      steps.appendChild(step);
    });
    learnMakeLoopsEl.appendChild(card);
  });
}

function renderTimeline() {
  timelineEl.innerHTML = "";
  timeline.forEach((item, index) => {
    const button = document.createElement("button");
    button.className = ["dayButton", index === currentDayIndex ? "active" : "", completedDays.has(item.day) ? "done" : ""].filter(Boolean).join(" ");
    button.innerHTML = `<strong>${item.day}</strong><small>Day ${item.day}</small><span class="nodePreview"><b>Day ${item.day}: ${item.title}</b><span>${item.promise}</span></span>`;
    button.addEventListener("click", () => { currentDayIndex = index; render(); saveState(); });
    timelineEl.appendChild(button);
  });
}

function render() {
  const item = timeline[currentDayIndex];
  $("#dayTag").textContent = `Day ${item.day}`;
  $("#dayTitle").textContent = item.title;
  $("#dayPromise").textContent = item.promise;
  $("#progressLabel").textContent = `Day ${item.day} / ${timeline.length}`;
  $("#progressFill").style.width = `${(item.day / timeline.length) * 100}%`;
  notesEl.value = notesByDay[item.day] || "";
  renderList("#goals", item.goals);
  renderList("#tools", item.tools);
  renderList("#steps", item.steps);
  renderList("#deliverables", item.deliverables);
  renderList("#reviewQuestions", item.review);
  renderLearnMakeLoops(item);
  renderResources(item.resources);
  renderTimeline();
}

$("#prevDay").addEventListener("click", () => { currentDayIndex = Math.max(0, currentDayIndex - 1); render(); saveState(); });
$("#nextDay").addEventListener("click", () => { currentDayIndex = Math.min(timeline.length - 1, currentDayIndex + 1); render(); saveState(); });
$("#completeDay").addEventListener("click", () => { const day = timeline[currentDayIndex].day; completedDays.add(day); render(); saveState(); window.hobby?.notification.show("Daily planning complete", `Day ${day} saved.`); });
notesEl.addEventListener("input", () => { notesByDay[timeline[currentDayIndex].day] = notesEl.value; saveState(); });

window.hobby?.storage.get(storageKey).then((state) => {
  if (state) {
    currentDayIndex = state.currentDayIndex || 0;
    completedDays = new Set(state.completedDays || []);
    Object.assign(notesByDay, state.notesByDay || {});
    Object.assign(loopProgressByDay, state.loopProgressByDay || {});
  }
  render();
});
render();
