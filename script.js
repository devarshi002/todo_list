const input = document.getElementById("input");
const addBtn = document.getElementById("addBtn");
const list = document.getElementById("list");

// Load saved todos
let todos = JSON.parse(localStorage.getItem("todos")) || [];

// Render todos
function renderTodos() {
  list.innerHTML = "";

  todos.forEach((todo, index) => {
    const li = document.createElement("li");

    li.innerHTML = `
      <span class="${todo.completed ? "done" : ""}">
        ${todo.text}
      </span>
      <div>
        <button onclick="toggle(${index})">✔</button>
        <button onclick="removeTodo(${index})">❌</button>
      </div>
    `;

    list.appendChild(li);
  });

  localStorage.setItem("todos", JSON.stringify(todos));
}

// Add todo
addBtn.addEventListener("click", () => {
  if (input.value.trim() === "") return;

  todos.push({
    text: input.value,
    completed: false
  });

  input.value = "";
  renderTodos();
});

// Toggle complete
function toggle(index) {
  todos[index].completed = !todos[index].completed;
  renderTodos();
}

// Delete todo
function removeTodo(index) {
  todos.splice(index, 1);
  renderTodos();
}

// Initial render
renderTodos();