const params = new URLSearchParams(window.location.search);
const entry = params.get("entry") || "today";
const titles = {
  today: ["今日健身计划", "完成 4 个动作，留下 2 次力竭余量"],
  log: ["动作记录", "记录组数、重量、次数和体感"],
  recovery: ["恢复检查", "检查睡眠、酸痛、压力和能量"]
};
document.querySelector("#title").textContent = titles[entry]?.[0] || titles.today[0];
document.querySelector("#goal").textContent = titles[entry]?.[1] || titles.today[1];
const textarea = document.querySelector("textarea");
window.hobby?.storage.get("fitness.note").then((value) => { textarea.value = value || ""; });
textarea.addEventListener("input", () => window.hobby?.storage.set("fitness.note", textarea.value));
document.querySelector("#done").addEventListener("click", () => {
  window.hobby?.notification.show("健身计划已完成", "记录一下体感，方便下次调整。");
});
