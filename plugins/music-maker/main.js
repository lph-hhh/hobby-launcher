const params = new URLSearchParams(window.location.search);
const entry = params.get("entry") || "today";

const content = {
  today: {
    title: "今日音乐练习",
    goal: "45 分钟内导出一个 8 小节 loop"
  },
  loop: {
    title: "新建 8 小节 Loop",
    goal: "只用 Drums / Bass / Chords / Melody 做出可循环片段"
  },
  review: {
    title: "作品复盘",
    goal: "用三句话找出下一首作品的唯一改进点"
  }
};

document.querySelector("#title").textContent = content[entry]?.title ?? content.today.title;
document.querySelector("#goal").textContent = content[entry]?.goal ?? content.today.goal;

let secondsLeft = 45 * 60;
let timer = null;
const startButton = document.querySelector("#start");
const textareas = [...document.querySelectorAll("textarea")];

window.hobby?.storage.get("review").then((review) => {
  if (!review) {
    return;
  }

  textareas[0].value = review.best || "";
  textareas[1].value = review.next || "";
});

textareas.forEach((textarea) => {
  textarea.addEventListener("input", () => {
    window.hobby?.storage.set("review", {
      best: textareas[0].value,
      next: textareas[1].value,
      updatedAt: new Date().toISOString()
    });
  });
});

function renderTimer() {
  const minutes = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const seconds = String(secondsLeft % 60).padStart(2, "0");
  startButton.textContent = timer ? `${minutes}:${seconds}` : "开始 45:00";
}

startButton.addEventListener("click", () => {
  if (timer) {
    clearInterval(timer);
    timer = null;
    renderTimer();
    return;
  }

  timer = setInterval(() => {
    secondsLeft -= 1;
    renderTimer();

    if (secondsLeft <= 0) {
      clearInterval(timer);
      timer = null;
      secondsLeft = 45 * 60;
      renderTimer();
      window.hobby?.notification.show("音乐练习完成", "现在导出音频，然后写两句复盘。");
    }
  }, 1000);
});
