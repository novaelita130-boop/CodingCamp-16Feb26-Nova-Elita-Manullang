const todoForm = document.getElementById("todoForm");
const todoInput = document.getElementById("todoInput");
const dateInput = document.getElementById("dateInput");
const todoList = document.getElementById("todoList");

// Submit form
todoForm.addEventListener("submit", function (e) {
  e.preventDefault();

  // Validasi input
  if (todoInput.value === "" || dateInput.value === "") {
    alert("Please fill in all fields!");
    return;
  }

  addTodo(todoInput.value, dateInput.value);

  todoInput.value = "";
  dateInput.value = "";
});

// Tambah todo
function addTodo(task, date) {
  const li = document.createElement("li");

  li.innerHTML = `
    <span onclick="toggleComplete(this)">
      ${task} <br><small>${date}</small>
    </span>
    <button onclick="deleteTodo(this)">Delete</button>
  `;

  li.dataset.status = "active";
  todoList.appendChild(li);
}

// Hapus todo
function deleteTodo(button) {
  button.parentElement.remove();
}

// Toggle selesai
function toggleComplete(span) {
  const li = span.parentElement;
  li.classList.toggle("completed");

  if (li.classList.contains("completed")) {
    li.dataset.status = "completed";
  } else {
    li.dataset.status = "active";
  }
}

// Filter todo
function filterTodos(filter) {
  const todos = document.querySelectorAll("li");

  todos.forEach(todo => {
    if (filter === "all") {
      todo.style.display = "flex";
    } else if (todo.dataset.status === filter) {
      todo.style.display = "flex";
    } else {
      todo.style.display = "none";
    }
  });
}