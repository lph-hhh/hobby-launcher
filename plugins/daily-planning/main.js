const params = new URLSearchParams(window.location.search);
const entry = params.get("entry") || "today";
const titles = {
  today: ["今日企划", "选 3 件真正重要的事，安排时间块"],
  capture: ["快速收集", "把脑子里的杂项先放进收集箱"],
  review: ["夜间复盘", "写下完成、阻塞和明天第一步"]
};
document.querySelector("#title").textContent = titles[entry]?.[0] || titles.today[0];
document.querySelector("#goal").textContent = titles[entry]?.[1] || titles.today[1];
const textarea = document.querySelector("textarea");
window.hobby?.storage.get("plan.note").then((value) => { textarea.value = value || ""; });
textarea.addEventListener("input", () => window.hobby?.storage.set("plan.note", textarea.value));
document.querySelector("#done").addEventListener("click", () => {
  window.hobby?.notification.show("日常企划已记录", "保持今天的第一步足够小。");
});
