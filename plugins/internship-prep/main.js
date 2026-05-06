const params = new URLSearchParams(window.location.search);
const entry = params.get("entry") || "today";
const titles = {
  today: ["今日实习准备", "推进 3 个小任务，不追求一次做完"],
  resume: ["简历打磨", "只优化一段经历，让表达更具体"],
  interview: ["面试训练", "练习一个回答，录音复盘一次"]
};
document.querySelector("#title").textContent = titles[entry]?.[0] || titles.today[0];
document.querySelector("#goal").textContent = titles[entry]?.[1] || titles.today[1];
const textarea = document.querySelector("textarea");
window.hobby?.storage.get("intern.note").then((value) => { textarea.value = value || ""; });
textarea.addEventListener("input", () => window.hobby?.storage.set("intern.note", textarea.value));
document.querySelector("#done").addEventListener("click", () => {
  window.hobby?.notification.show("实习准备已记录", "下一步只留一个明确动作。");
});
