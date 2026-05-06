const storageKey = "fitness.timeline";
const accent = "#5ee0a0";

const timeline = [
  {
    day: 1,
    title: "Baseline and movement screen",
    promise: "Start with a clear picture of your current body state.",
    goals: ["Record bodyweight, sleep, energy, and soreness.", "Film or note squat, hinge, push, pull, and plank quality.", "Finish a short full-body session without chasing fatigue."],
    tools: ["Workout log", "RPE", "Movement screen", "Warm-up"],
    steps: ["Warm up for 6 minutes with easy mobility.", "Do 2 light sets each: squat, hip hinge, push-up, row, plank.", "Rate each movement from 1-5 for comfort and control.", "Log bodyweight, energy, soreness, and sleep.", "Stop while you still feel fresh."],
    deliverables: ["Baseline workout log", "Movement score for 5 patterns"],
    review: ["Which movement felt most awkward?", "What is one constraint to respect tomorrow?"],
    resources: [["NHS physical activity guidelines", "General activity guidance and baseline expectations.", "https://www.nhs.uk/live-well/exercise/"], ["ACE exercise library", "Reference for common movement patterns.", "https://www.acefitness.org/resources/everyone/exercise-library/"], ["ExRx exercise directory", "Detailed exercise reference and muscle groups.", "https://exrx.net/Lists/Directory"], ["Stronger by Science", "Evidence-based training articles for later reading.", "https://www.strongerbyscience.com/"]]
  },
  {
    day: 2,
    title: "Lower body foundation",
    promise: "Build a simple lower-body session you can repeat.",
    goals: ["Practice squat and hinge patterns.", "Log sets, reps, and RPE.", "Leave 2-3 reps in reserve."],
    tools: ["Squat pattern", "Hinge pattern", "RPE", "Rest timer"],
    steps: ["Warm up hips and ankles.", "Do 3 sets of goblet squat or bodyweight squat.", "Do 3 sets of Romanian deadlift or hip hinge drill.", "Add 2 sets of calf raises or glute bridges.", "Log RPE and any discomfort."],
    deliverables: ["Lower-body workout log", "One technique note"],
    review: ["Did knees, hips, or back feel uncomfortable?", "Was the effort too easy, too hard, or right?"],
    resources: [["ACE squat pattern", "Exercise reference for squat variations.", "https://www.acefitness.org/resources/everyone/exercise-library/"], ["ExRx squat directory", "Squat movement references.", "https://exrx.net/Lists/ExList/ThighWt"], ["RPE overview", "Use effort ratings without maxing out.", "https://www.strongerbyscience.com/autoregulation/"], ["NHS strength exercises", "Simple strength examples.", "https://www.nhs.uk/live-well/exercise/strength-and-flexibility-exercises/"]]
  },
  {
    day: 3,
    title: "Upper body foundation",
    promise: "Create a repeatable push and pull session.",
    goals: ["Practice one push and one pull.", "Keep shoulders comfortable.", "Log reps and form quality."],
    tools: ["Push-up / press", "Row / pull", "Shoulder warm-up", "RPE"],
    steps: ["Warm up shoulders with circles and band pull-aparts if available.", "Do 3 sets of push-ups or dumbbell press.", "Do 3 sets of rows or lat pulldowns.", "Add 2 sets of side plank or dead bug.", "Log reps, RPE, and shoulder comfort."],
    deliverables: ["Upper-body workout log", "One push/pull adjustment"],
    review: ["Did the push or pull feel more natural?", "What needs to be lighter or slower next time?"],
    resources: [["ACE push-up", "Push-up form reference.", "https://www.acefitness.org/resources/everyone/exercise-library/"], ["ExRx back exercises", "Pulling movement reference.", "https://exrx.net/Lists/ExList/BackWt"], ["NHS strength exercises", "Simple at-home strength ideas.", "https://www.nhs.uk/live-well/exercise/strength-and-flexibility-exercises/"], ["Stronger by Science training", "Evidence-based strength training reading.", "https://www.strongerbyscience.com/complete-strength-training-guide/"]]
  },
  {
    day: 4,
    title: "Recovery and mobility",
    promise: "Recovery is part of the plan, not a day you failed.",
    goals: ["Do a light mobility session.", "Check soreness and sleep.", "Prepare the next training day."],
    tools: ["Mobility", "Recovery log", "Walk", "Sleep note"],
    steps: ["Walk 15-25 minutes at easy pace.", "Do 8 minutes of hips, chest, and back mobility.", "Rate soreness for legs, upper body, and back.", "Write one recovery action for tonight.", "Do not add hard training today."],
    deliverables: ["Recovery log", "Tomorrow readiness score"],
    review: ["What recovered well?", "What still feels tight or tired?"],
    resources: [["NHS flexibility exercises", "Simple mobility and flexibility reference.", "https://www.nhs.uk/live-well/exercise/strength-and-flexibility-exercises/"], ["Sleep Foundation exercise and sleep", "Understand recovery and sleep relationship.", "https://www.sleepfoundation.org/physical-activity/exercise-and-sleep"], ["ACE stretching", "Stretching exercise examples.", "https://www.acefitness.org/resources/everyone/exercise-library/"], ["WHO activity fact sheet", "General physical activity guidance.", "https://www.who.int/news-room/fact-sheets/detail/physical-activity"]]
  },
  {
    day: 5,
    title: "Full-body A session",
    promise: "Turn separate movements into a complete workout.",
    goals: ["Complete 4 movements.", "Use moderate effort.", "Keep session under 50 minutes."],
    tools: ["Full-body template", "Rest timer", "RPE", "Workout log"],
    steps: ["Warm up 6 minutes.", "Squat 3 sets.", "Push 3 sets.", "Hinge 2-3 sets.", "Row 3 sets.", "Log sets, reps, load, RPE, and total time."],
    deliverables: ["Full-body A workout log", "Session duration"],
    review: ["Was the session too long?", "Which movement should lead next session?"],
    resources: [["NHS strength exercises", "Simple exercise reference.", "https://www.nhs.uk/live-well/exercise/strength-and-flexibility-exercises/"], ["ACE exercise library", "Lookup substitutions.", "https://www.acefitness.org/resources/everyone/exercise-library/"], ["ExRx directory", "Exercise alternatives by muscle group.", "https://exrx.net/Lists/Directory"], ["Stronger by Science beginner guide", "Training principles for progression.", "https://www.strongerbyscience.com/complete-strength-training-guide/"]]
  },
  {
    day: 6,
    title: "Cardio base and breathing",
    promise: "Improve stamina without draining tomorrow's strength.",
    goals: ["Do easy zone-2 style cardio.", "Keep breathing controlled.", "Record energy before and after."],
    tools: ["Walk / bike / jog", "Talk test", "Timer", "Energy log"],
    steps: ["Choose walking, cycling, or easy jogging.", "Move for 20-30 minutes at a pace where you can talk.", "Do not sprint.", "Log mood and energy before and after.", "Write whether cardio helped or hurt your day."],
    deliverables: ["Cardio log", "Before/after energy note"],
    review: ["Did cardio feel sustainable?", "What duration should you repeat next week?"],
    resources: [["NHS aerobic exercise", "Accessible cardio guidance.", "https://www.nhs.uk/live-well/exercise/"], ["CDC physical activity basics", "Aerobic and strengthening basics.", "https://www.cdc.gov/physical-activity-basics/"], ["WHO physical activity", "Global activity recommendations.", "https://www.who.int/news-room/fact-sheets/detail/physical-activity"], ["ACE cardio exercises", "Cardio exercise references.", "https://www.acefitness.org/resources/everyone/exercise-library/"]]
  },
  {
    day: 7,
    title: "Week 1 review",
    promise: "Use the first week to design a smarter second week.",
    goals: ["Review all logs.", "Pick your best workout structure.", "Choose one progression for week 2."],
    tools: ["Training log", "RPE review", "Recovery review", "Weekly plan"],
    steps: ["Read days 1-6 notes.", "Circle the two movements that felt best.", "Circle one movement that needs technique work.", "Choose next week's schedule.", "Write one rule: add load, add reps, or improve form."],
    deliverables: ["Week 1 review", "Week 2 rule"],
    review: ["What made training easier to start?", "What should be removed from the plan?"],
    resources: [["Stronger by Science progression", "Principles for progression and autoregulation.", "https://www.strongerbyscience.com/autoregulation/"], ["ExRx training principles", "Reference for progression concepts.", "https://exrx.net/WeightTraining"], ["NHS exercise motivation", "Sustainable exercise habits.", "https://www.nhs.uk/live-well/exercise/"], ["ACE fitness articles", "General training and habit articles.", "https://www.acefitness.org/resources/everyone/"]]
  },
  {
    day: 8,
    title: "Full-body B session",
    promise: "A second template gives your week variety without complexity.",
    goals: ["Use different variations than Day 5.", "Keep effort moderate.", "Log everything."],
    tools: ["Exercise variation", "Workout log", "RPE", "Technique cue"],
    steps: ["Warm up.", "Lunge or split squat 3 sets.", "Overhead press or incline push 3 sets.", "Hip thrust or deadlift variation 3 sets.", "Pulldown or row 3 sets.", "Log one cue per movement."],
    deliverables: ["Full-body B log", "Four technique cues"],
    review: ["Which template feels more repeatable, A or B?", "Which movement should stay light?"],
    resources: [["ACE exercise library", "Find safe substitutions.", "https://www.acefitness.org/resources/everyone/exercise-library/"], ["ExRx directory", "Variation lookup.", "https://exrx.net/Lists/Directory"], ["NHS strength exercises", "Basic movement alternatives.", "https://www.nhs.uk/live-well/exercise/strength-and-flexibility-exercises/"], ["Stronger by Science guide", "General strength structure.", "https://www.strongerbyscience.com/complete-strength-training-guide/"]]
  },
  {
    day: 9,
    title: "Technique focus day",
    promise: "Better reps beat harder reps today.",
    goals: ["Choose one weak movement.", "Practice with lighter effort.", "Record a form cue."],
    tools: ["Video check", "Tempo", "Range of motion", "Technique log"],
    steps: ["Choose the movement with the most uncertainty.", "Do 4-5 light practice sets.", "Slow down the lowering phase.", "Record or write what changed.", "Stop before fatigue ruins form."],
    deliverables: ["Technique practice log", "One reliable cue"],
    review: ["What cue improved the rep immediately?", "What still feels unclear?"],
    resources: [["ACE exercise library", "Check movement demos.", "https://www.acefitness.org/resources/everyone/exercise-library/"], ["ExRx directory", "Detailed muscle and movement reference.", "https://exrx.net/Lists/Directory"], ["Stronger by Science technique", "Long-form training reference.", "https://www.strongerbyscience.com/"], ["NHS strength exercises", "Simple form options.", "https://www.nhs.uk/live-well/exercise/strength-and-flexibility-exercises/"]]
  },
  {
    day: 10,
    title: "Progression test",
    promise: "Small progression creates confidence without maxing out.",
    goals: ["Add a small amount of reps or load.", "Keep RPE below 8.", "Compare to last similar session."],
    tools: ["Progression rule", "RPE", "Workout comparison", "Rest timer"],
    steps: ["Pick one main movement from Day 5 or 8.", "Add 1-2 reps per set or a small load increase.", "Keep all other movements normal.", "Compare RPE to last time.", "Write whether progression was earned."],
    deliverables: ["Progression log", "Pass/fail note"],
    review: ["Did performance improve without form breaking?", "Should next session progress or hold steady?"],
    resources: [["Stronger by Science autoregulation", "Progress without forcing maxes.", "https://www.strongerbyscience.com/autoregulation/"], ["ExRx progression basics", "Training principle reference.", "https://exrx.net/WeightTraining"], ["ACE fitness articles", "Accessible progression advice.", "https://www.acefitness.org/resources/everyone/"], ["NHS exercise", "Keep progress sustainable.", "https://www.nhs.uk/live-well/exercise/"]]
  },
  {
    day: 11,
    title: "Recovery and nutrition check",
    promise: "Training works better when recovery is visible.",
    goals: ["Check protein, hydration, and sleep.", "Do easy movement.", "Adjust tomorrow's plan if needed."],
    tools: ["Recovery checklist", "Meal note", "Hydration note", "Walk"],
    steps: ["Write yesterday's sleep duration.", "Write one protein source you ate today.", "Walk 15-20 minutes.", "Rate soreness and motivation.", "Decide if tomorrow is normal, lighter, or rest."],
    deliverables: ["Recovery checklist", "Tomorrow readiness call"],
    review: ["What recovery habit is easiest to improve?", "What should not be forced tomorrow?"],
    resources: [["NHS healthy eating", "General nutrition guidance.", "https://www.nhs.uk/live-well/eat-well/"], ["Sleep Foundation", "Sleep and exercise relationship.", "https://www.sleepfoundation.org/physical-activity/exercise-and-sleep"], ["WHO activity", "Sustainable activity context.", "https://www.who.int/news-room/fact-sheets/detail/physical-activity"], ["ACE recovery articles", "Recovery education.", "https://www.acefitness.org/resources/everyone/"]]
  },
  {
    day: 12,
    title: "Repeat best session",
    promise: "Repeating a good template is how routine forms.",
    goals: ["Repeat your best session from the sprint.", "Keep setup friction low.", "Log improvements."],
    tools: ["Favorite template", "Workout log", "RPE", "Progress note"],
    steps: ["Choose Full-body A or B.", "Use the same movement order.", "Try to improve one small metric only.", "Keep form consistent.", "Log what improved."],
    deliverables: ["Repeat session log", "One measurable improvement"],
    review: ["Was repeating easier than designing from scratch?", "What should become your default workout?"],
    resources: [["Stronger by Science training guide", "Why repeatable structure matters.", "https://www.strongerbyscience.com/complete-strength-training-guide/"], ["ExRx directory", "Keep substitutions consistent.", "https://exrx.net/Lists/Directory"], ["ACE exercise library", "Exercise reference.", "https://www.acefitness.org/resources/everyone/exercise-library/"], ["NHS exercise", "Sustainable activity guidance.", "https://www.nhs.uk/live-well/exercise/"]]
  },
  {
    day: 13,
    title: "Build your weekly plan",
    promise: "A plan you can repeat beats a perfect plan you avoid.",
    goals: ["Pick 2-4 weekly training slots.", "Choose A/B workouts and cardio/recovery.", "Set rules for missed days."],
    tools: ["Weekly schedule", "A/B template", "Recovery day", "Missed-day rule"],
    steps: ["Choose realistic training days.", "Place Full-body A and B.", "Add one cardio or mobility day.", "Write a missed-day rule: resume next slot, no punishment.", "Save the plan in notes."],
    deliverables: ["Weekly training plan", "Missed-day rule"],
    review: ["Does this fit your real week?", "What friction should be removed?"],
    resources: [["NHS exercise guidelines", "Weekly activity context.", "https://www.nhs.uk/live-well/exercise/"], ["CDC activity basics", "Weekly aerobic and strength recommendations.", "https://www.cdc.gov/physical-activity-basics/"], ["WHO physical activity", "General weekly activity reference.", "https://www.who.int/news-room/fact-sheets/detail/physical-activity"], ["ACE articles", "Planning and exercise adherence.", "https://www.acefitness.org/resources/everyone/"]]
  },
  {
    day: 14,
    title: "Final review and next block",
    promise: "Leave with proof that you can run your own training loop.",
    goals: ["Review all logs.", "Choose next 2-week focus.", "Keep the plan simple."],
    tools: ["Training review", "Progress snapshot", "Next block", "Habit rule"],
    steps: ["Read the 14-day logs.", "List three wins.", "List one recurring problem.", "Choose next block focus: strength, consistency, cardio, or technique.", "Write next week's first workout."],
    deliverables: ["14-day fitness review", "Next block goal", "Next workout written"],
    review: ["What changed in confidence or energy?", "What is the smallest next step?"],
    resources: [["Stronger by Science", "Use for deeper training learning.", "https://www.strongerbyscience.com/"], ["ExRx", "Exercise reference for future blocks.", "https://exrx.net/"], ["ACE exercise library", "Movement library for substitutions.", "https://www.acefitness.org/resources/everyone/exercise-library/"], ["NHS exercise", "Keep the baseline healthy and sustainable.", "https://www.nhs.uk/live-well/exercise/"]]
  }
];

let currentDayIndex = 0;
let completedDays = new Set();
const notesByDay = {};
const loopProgressByDay = {};

const timelineEl = document.querySelector("#timeline");
const dayTagEl = document.querySelector("#dayTag");
const dayTitleEl = document.querySelector("#dayTitle");
const dayPromiseEl = document.querySelector("#dayPromise");
const progressLabelEl = document.querySelector("#progressLabel");
const progressFillEl = document.querySelector("#progressFill");
const notesEl = document.querySelector("#notes");
const learnMakeLoopsEl = document.querySelector("#learnMakeLoops");

function renderList(selector, items) {
  const root = document.querySelector(selector);
  root.innerHTML = "";
  items.forEach((item) => {
    const el = document.createElement("li");
    el.textContent = item;
    root.appendChild(el);
  });
}

function renderResources(resources) {
  const root = document.querySelector("#resources");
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
    {
      title: "Loop 1: Learn the cue",
      purpose: item.goals[0],
      learn: `Read or watch ${item.resources[0][0]} for 5 minutes.`,
      make: item.steps[0],
      check: item.review[0],
      note: "Write one body cue that made the movement easier."
    },
    {
      title: "Loop 2: Train the pattern",
      purpose: item.tools.slice(0, 2).join(" / "),
      learn: `Look up ${item.tools[0]} only enough to perform one set.`,
      make: item.steps[1] || item.steps[0],
      check: item.review[1] || item.review[0],
      note: "Record reps, effort, and any discomfort."
    },
    {
      title: "Loop 3: Log and adjust",
      purpose: item.deliverables[0],
      learn: "Review your log before adding more work.",
      make: item.steps[item.steps.length - 1],
      check: `Confirm you created: ${item.deliverables[0]}.`,
      note: "Write the next adjustment: add, hold, or reduce."
    }
  ];
}

function getLoopKey(day, loopIndex, step) {
  return `${day}:${loopIndex}:${step}`;
}

function renderLearnMakeLoops(item) {
  const progress = loopProgressByDay[item.day] || {};
  learnMakeLoopsEl.innerHTML = "";
  createLearnMakeLoops(item).forEach((loop, loopIndex) => {
    const card = document.createElement("div");
    card.className = "loopCard";
    const title = document.createElement("div");
    title.className = "loopTitle";
    title.innerHTML = `<strong>${loop.title}</strong><small>${loop.purpose}</small>`;
    const steps = document.createElement("div");
    steps.className = "loopSteps";
    [["learn", "Learn", loop.learn], ["make", "Train", loop.make], ["check", "Check", loop.check], ["note", "Note", loop.note]].forEach(([stepKey, label, copy]) => {
      const key = getLoopKey(item.day, loopIndex, stepKey);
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
    card.append(title, steps);
    learnMakeLoopsEl.appendChild(card);
  });
}

function saveState() {
  window.hobby?.storage.set(storageKey, { currentDayIndex, completedDays: [...completedDays], notesByDay, loopProgressByDay });
}

function renderTimeline() {
  timelineEl.innerHTML = "";
  timeline.forEach((item, index) => {
    const button = document.createElement("button");
    button.className = ["dayButton", index === currentDayIndex ? "active" : "", completedDays.has(item.day) ? "done" : ""].filter(Boolean).join(" ");
    button.innerHTML = `<strong>${item.day}</strong><small>Day ${item.day}</small><span class="nodePreview"><b>Day ${item.day}: ${item.title}</b><span>${item.promise}</span></span>`;
    button.addEventListener("click", () => {
      currentDayIndex = index;
      render();
      saveState();
    });
    timelineEl.appendChild(button);
  });
}

function render() {
  const item = timeline[currentDayIndex];
  dayTagEl.textContent = `Day ${item.day}`;
  dayTitleEl.textContent = item.title;
  dayPromiseEl.textContent = item.promise;
  progressLabelEl.textContent = `Day ${item.day} / ${timeline.length}`;
  progressFillEl.style.width = `${(item.day / timeline.length) * 100}%`;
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

document.querySelector("#prevDay").addEventListener("click", () => {
  currentDayIndex = Math.max(0, currentDayIndex - 1);
  render();
  saveState();
});

document.querySelector("#nextDay").addEventListener("click", () => {
  currentDayIndex = Math.min(timeline.length - 1, currentDayIndex + 1);
  render();
  saveState();
});

document.querySelector("#completeDay").addEventListener("click", () => {
  const day = timeline[currentDayIndex].day;
  completedDays.add(day);
  render();
  saveState();
  window.hobby?.notification.show("Fitness day complete", `Day ${day} training log saved.`);
});

notesEl.addEventListener("input", () => {
  notesByDay[timeline[currentDayIndex].day] = notesEl.value;
  saveState();
});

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
