const storageKey = "internship.timeline";

const references = [
  ["GitHub Docs: profile README", "Improve your public project presence.", "https://docs.github.com/en/account-and-profile/setting-up-and-managing-your-github-profile/customizing-your-profile/about-your-profile"],
  ["Google Interview Warmup", "Practice interview answers in a structured way.", "https://grow.google/certificates/interview-warmup/"],
  ["STAR method", "Structure behavioral answers clearly.", "https://www.themuse.com/advice/star-interview-method"],
  ["LinkedIn Help", "Reference for profile sections and job search workflow.", "https://www.linkedin.com/help/linkedin"]
];

const timeline = [
  ["Map target roles", "Decide what kind of internship you are actually preparing for.", ["Choose 1-2 target roles.", "Collect 5 job descriptions.", "Extract repeated keywords."], ["Job descriptions", "Keyword map", "Role filter"], ["Open 5 postings.", "Copy skill keywords.", "Group them into must-have and nice-to-have.", "Pick your primary role label.", "Write what you will not chase this round."], ["Target role note", "Keyword list"], ["Which role feels realistic?", "Which requirement appears most often?"]],
  ["Resume baseline", "Create a version you can improve instead of imagining one.", ["Find current resume.", "Mark weak bullets.", "Choose one section to fix first."], ["Resume file", "Bullet review", "Version naming"], ["Create resume_v0.", "Highlight vague bullets.", "Pick one project or experience.", "Write missing numbers or outcomes.", "Save resume_v1."], ["resume_v1", "Three weak bullet notes"], ["What sounds vague?", "What proof is missing?"]],
  ["Project inventory", "Turn scattered projects into a usable project bank.", ["List 3 projects.", "Write tech stack and role.", "Pick one flagship."], ["Project bank", "Tech stack", "Impact note"], ["Create a project table.", "For each project, write problem, solution, tech, result.", "Pick the strongest one.", "Write why it matters.", "Save as project_bank."], ["Project bank", "Flagship project chosen"], ["Which project has the clearest impact?", "Which project needs evidence?"]],
  ["Rewrite one project bullet", "One strong bullet is better than five generic bullets.", ["Rewrite one resume bullet.", "Use action + method + result.", "Keep it specific."], ["Resume bullet", "Impact metric", "STAR"], ["Choose one weak bullet.", "Start with an action verb.", "Add technical method.", "Add result or scope.", "Compare before and after."], ["One improved bullet"], ["Is the new bullet measurable?", "Can you defend it in interview?"]],
  ["GitHub polish", "Make your public work easier to understand.", ["Pick one repo.", "Improve README intro.", "Add run steps or screenshots."], ["GitHub README", "Project summary", "Setup steps"], ["Open flagship repo.", "Write what it does in two lines.", "Add tech stack.", "Add run command.", "Commit the README edit."], ["Updated README or TODO"], ["Could a stranger understand it?", "What proof is still missing?"]],
  ["Application tracker", "Make applications visible and less chaotic.", ["Create tracker columns.", "Add 10 companies or roles.", "Define statuses."], ["Tracker", "Status", "Next action"], ["Create columns: company, role, link, status, date, next.", "Add 10 leads.", "Set status for each.", "Pick 3 to apply first.", "Write next action."], ["Application tracker"], ["Which roles fit best?", "What blocks applying today?"]],
  ["Self-introduction v1", "Prepare a short answer you can actually say.", ["Write 60-second intro.", "Record once.", "Revise one sentence."], ["Pitch", "Recording", "Clarity"], ["Draft who you are.", "Add target role.", "Mention strongest project.", "Record on phone.", "Cut one vague sentence."], ["60-second intro v1"], ["Does it sound natural?", "What line feels weak?"]],
  ["Apply to first roles", "Ship applications before the system becomes decorative.", ["Apply to 3 roles.", "Customize one resume line.", "Update tracker."], ["Job board", "Resume version", "Tracker"], ["Pick 3 tracker entries.", "Read JD keywords.", "Adjust one bullet if needed.", "Submit or save draft.", "Update status and date."], ["3 application records"], ["What slowed submission?", "Which role deserves follow-up?"]],
  ["Interview project story", "Turn one project into a clear spoken story.", ["Write project pitch.", "Cover problem, approach, result.", "Practice once."], ["Project pitch", "STAR", "Tradeoff"], ["Choose flagship project.", "Write 5 bullets: context, goal, implementation, challenge, result.", "Say it aloud.", "Fix unclear words.", "Save v1."], ["Project story v1"], ["Can you explain the hard part?", "What result proves success?"]],
  ["Technical gap scan", "Find one gap to practice, not twenty.", ["Scan target JDs.", "Pick one recurring gap.", "Create a tiny practice task."], ["JD scan", "Skill gap", "Practice task"], ["Review keyword list.", "Mark unfamiliar items.", "Pick the most common gap.", "Find one tiny exercise.", "Schedule it."], ["Skill gap note", "Practice task"], ["Is this gap actually common?", "Can it be practiced in 30 minutes?"]],
  ["Behavioral answers", "Prepare reusable answers without memorizing scripts.", ["Write 3 STAR answers.", "Focus on conflict, learning, impact."], ["STAR", "Behavioral bank", "Reflection"], ["Pick 3 questions.", "Write situation and task.", "Add action and result.", "Trim to 90 seconds.", "Record one answer."], ["3 STAR answers"], ["Which answer has the clearest result?", "Which sounds too scripted?"]],
  ["Mock interview mini-session", "Practice retrieval, not just preparation.", ["Run 20-minute mock.", "Answer intro + project + one behavior.", "Write feedback."], ["Timer", "Recording", "Feedback"], ["Set 20-minute timer.", "Answer self-intro.", "Answer project pitch.", "Answer one behavioral question.", "Write 3 fixes."], ["Mock notes", "3 fixes"], ["Where did you ramble?", "What answer needs evidence?"]],
  ["Follow-up and pipeline review", "Keep momentum after the first applications.", ["Review tracker.", "Plan follow-ups.", "Select next 5 applications."], ["Tracker review", "Follow-up", "Priority"], ["Open tracker.", "Update stale statuses.", "Pick follow-up candidates.", "Pick next 5 roles.", "Write tomorrow's first application."], ["Updated tracker", "Next 5 roles"], ["What stage is weakest?", "Where should effort shift?"]],
  ["Final internship kit", "Leave with a reusable job-search operating system.", ["Finalize resume version.", "Finalize project pitch.", "Set weekly cadence."], ["Resume", "Project story", "Weekly cadence"], ["Save current resume as sprint_final.", "Save project pitch.", "Review tracker.", "Set weekly goals: applications, practice, project work.", "Write next Monday action."], ["Internship kit", "Weekly cadence"], ["What improved most?", "What is the next bottleneck?"]]
].map((item, index) => ({ day: index + 1, title: item[0], promise: item[1], goals: item[2], tools: item[3], steps: item[4], deliverables: item[5], review: item[6], resources: references }));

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
    ["Loop 1: Learn an example", item.goals[0], `Read ${item.resources[0][0]} or one saved example for 5 minutes.`, item.steps[0], item.review[0], "Write one pattern worth copying."],
    ["Loop 2: Edit one asset", item.tools.slice(0, 2).join(" / "), `Look up ${item.tools[0]} only enough to make one edit.`, item.steps[1] || item.steps[0], item.review[1] || item.review[0], "Record what became clearer."],
    ["Loop 3: Ship today's proof", item.deliverables[0], "Check the task instructions, then stop researching.", item.steps[item.steps.length - 1], `Confirm you created: ${item.deliverables[0]}.`, "Write the next concrete job-search action."]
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
    [["learn", "Learn", loop.learn], ["make", "Apply", loop.make], ["check", "Check", loop.check], ["note", "Note", loop.note]].forEach(([stepKey, label, copy]) => {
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
$("#completeDay").addEventListener("click", () => { const day = timeline[currentDayIndex].day; completedDays.add(day); render(); saveState(); window.hobby?.notification.show("Internship prep complete", `Day ${day} saved.`); });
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
