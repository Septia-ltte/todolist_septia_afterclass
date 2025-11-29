const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const clearAllBtn = document.getElementById("clearAllBtn");
const taskList = document.getElementById("taskList");

let todos = [];

const STORAGE_KEY = "todo_list_data";

// Ambil data dari localStorage
function loadTodos() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    todos = JSON.parse(saved);
  }
}

// Simpan data ke localStorage
function saveTodos() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
}

// Render tugas
function render() {
  taskList.innerHTML = "";

  todos.forEach((todo) => {
    const li = document.createElement("li");
    li.className = todo.done ? "done" : "";
    li.style.display = "flex";
    li.style.alignItems = "center";
    li.style.padding = "12px";
    li.style.border = "2px solid #e8ddff";
    li.style.borderRadius = "14px";
    li.style.boxShadow = "0 3px 8px rgba(170, 150, 200, 0.15)";
    li.style.background = "#ffffff";

    // Checkbox
    const doneCheckbox = document.createElement("input");
    doneCheckbox.type = "checkbox";
    doneCheckbox.checked = todo.done;
    doneCheckbox.className = "done-checkbox"; 

    doneCheckbox.onchange = () => {
      todo.done = doneCheckbox.checked;
      saveTodos();
      render();
    };

    // Teks
    const textSpan = document.createElement("span");
    textSpan.textContent = todo.text;
    textSpan.style.flex = "1";

    if (todo.done) {
      textSpan.style.textDecoration = "line-through";
      textSpan.style.opacity = "0.6";
    }

    // Tombol Hapus
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Hapus";
    deleteBtn.onclick = () => {
      todos = todos.filter((t) => t.id !== todo.id);
      saveTodos();
      render();
    };

    // Tombol Edit
    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.onclick = () => {
      const newText = prompt("Ubah list:", todo.text);

      if (newText === null) return;
      if (newText.trim() === "") {
        alert("isi dulu ya bestie!");
        return;
      }

      todo.text = newText.trim();
      saveTodos();
      render();
    };

    li.appendChild(doneCheckbox);
    li.appendChild(textSpan);
    li.appendChild(deleteBtn);
    li.appendChild(editBtn);

    taskList.appendChild(li);
  });
}

// Tambah data baru
function addTodo() {
  const text = taskInput.value.trim();

  if (text === "") {
    alert("isi dulu plis!");
    return;
  }

  const newTodo = {
    id: Date.now().toString(),
    text,
    done: false
  };

  todos.push(newTodo);
  taskInput.value = "";
  saveTodos();
  render();
}

// Event listeners
addBtn.addEventListener("click", addTodo);

taskInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") addTodo();
});

clearAllBtn.addEventListener("click", () => {
  if (todos.length === 0) return;
  if (confirm("Yakin ingin menghapus semua?")) {
    todos = [];
    saveTodos();
    render();
  }
});

// Init
loadTodos();
render();
