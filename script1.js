let todos = JSON.parse(localStorage.getItem("todos")) || [];

function addTodo() {
    let input = document.getElementById("input");

    if (input.value.trim() === "") return;

    todos.push({
        text: input.value,
        completed: false
    });

    input.value = "";

    saveData();
    showTodos();
}

function showTodos() {
    let list = document.getElementById("list");
    list.innerHTML = "";

    for (let i = 0; i < todos.length; i++) {
        list.innerHTML += `
        <li>
            <span style="text-decoration:${todos[i].completed ? "line-through" : "none"}">
                ${todos[i].text}
            </span>
            <button onclick="toggleTodo(${i})">✔</button>
            <button onclick="deleteTodo(${i})">❌</button>
        </li>
        `;
    }
}

function deleteTodo(index) {
    todos.splice(index, 1);
    saveData();
    showTodos();
}

function toggleTodo(index) {
    todos[index].completed = !todos[index].completed;
    saveData();
    showTodos();
}

function saveData() {
    localStorage.setItem("todos", JSON.stringify(todos));
}

// ENTER KEY SUPPORT
document.getElementById("input").addEventListener("keypress", function(e) {
    if (e.key === "Enter") {
        addTodo();
    }
});

showTodos();