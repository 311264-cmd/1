const actionButton = document.getElementById("actionButton");
const output = document.getElementById("output");
const addItemButton = document.getElementById("addItemButton");
const itemList = document.getElementById("itemList");

let itemCounter = 1;
let themeToggle = false;

function formatTime(date) {
  return date.toLocaleTimeString("zh-TW", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
}

function updateOutput() {
  const now = new Date();
  output.textContent = `目前時間：${formatTime(now)}，主題已切換 ${themeToggle ? "深色" : "淺色"}`;
}

function toggleTheme() {
  themeToggle = !themeToggle;
  if (themeToggle) {
    document.documentElement.style.setProperty("--bg", "#0f111a");
    document.documentElement.style.setProperty("--card", "#151827");
    document.documentElement.style.setProperty("--text", "#eef1ff");
    document.documentElement.style.setProperty("--accent", "#9a8cff");
    document.documentElement.style.setProperty("--accent-strong", "#7865ff");
    document.documentElement.style.setProperty("--border", "#2d335a");
    document.body.style.background = "linear-gradient(160deg, #0d101e 0%, #1c2140 100%)";
  } else {
    document.documentElement.style.setProperty("--bg", "#f7f7ff");
    document.documentElement.style.setProperty("--card", "#ffffff");
    document.documentElement.style.setProperty("--text", "#1d1f29");
    document.documentElement.style.setProperty("--accent", "#5f6bfd");
    document.documentElement.style.setProperty("--accent-strong", "#2f40f6");
    document.documentElement.style.setProperty("--border", "#dce0ff");
    document.body.style.background = "linear-gradient(160deg, #fdfbff 0%, #f1f4ff 100%)";
  }
}

function createListItem(index) {
  const li = document.createElement("li");
  li.textContent = `項目 ${index}：這是一個純前端動態清單`;
  return li;
}

actionButton.addEventListener("click", () => {
  toggleTheme();
  updateOutput();
});

addItemButton.addEventListener("click", () => {
  const listItem = createListItem(itemCounter);
  itemList.appendChild(listItem);
  itemCounter += 1;
});

// 初始化第一筆範例項目
itemList.appendChild(createListItem(itemCounter));
itemCounter += 1;
updateOutput();
