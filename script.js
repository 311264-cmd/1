const todoTitleInput = document.getElementById("todoTitle");
const todoDescriptionInput = document.getElementById("todoDescription");
const addTodoButton = document.getElementById("addTodoButton");
const todoList = document.getElementById("todoList");

const todos = [
  {
    title: "Todo 1",
    description: "這是 Todo 1 的描述，點擊項目可以展開此說明。",
    completed: false,
    expanded: false,
  },
  {
    title: "Todo 2",
    description: "這是 Todo 2 的描述，用於示範預設 Todo 內容。",
    completed: false,
    expanded: false,
  },
];

function renderTodos() {
  todoList.innerHTML = "";

  todos.forEach((todo, index) => {
    const item = document.createElement("li");
    item.className = "todo-item";

    const mainRow = document.createElement("div");
    mainRow.className = "todo-main";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = todo.completed;
    checkbox.addEventListener("change", () => {
      todo.completed = checkbox.checked;
    });

    const title = document.createElement("span");
    title.className = "todo-title";
    title.textContent = todo.title;
    title.addEventListener("click", () => {
      todo.expanded = !todo.expanded;
      renderTodos();
    });

    const deleteButton = document.createElement("button");
    deleteButton.className = "delete-button";
    deleteButton.type = "button";
    deleteButton.textContent = "刪除";
    deleteButton.addEventListener("click", () => {
      todos.splice(index, 1);
      renderTodos();
    });

    mainRow.appendChild(checkbox);
    mainRow.appendChild(title);
    mainRow.appendChild(deleteButton);

    const description = document.createElement("div");
    description.className = `todo-description ${todo.expanded ? "expanded" : ""}`;
    description.textContent = todo.description;

    item.appendChild(mainRow);
    item.appendChild(description);
    todoList.appendChild(item);
  });
}

function addTodo() {
  const title = todoTitleInput.value.trim();
  const description = todoDescriptionInput.value.trim();

  if (!title) {
    alert("請輸入 Todo 名稱。");
    todoTitleInput.focus();
    return;
  }

  todos.push({
    title,
    description: description || "尚未填寫描述。",
    completed: false,
    expanded: false,
  });

  todoTitleInput.value = "";
  todoDescriptionInput.value = "";
  renderTodos();
}

addTodoButton.addEventListener("click", addTodo);

renderTodos();
