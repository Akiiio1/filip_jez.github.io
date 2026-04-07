let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let filter = "all";

const input = document.getElementById("taskInput");
const priority = document.getElementById("priority");
const list = document.getElementById("taskList");
const stats = document.getElementById("stats");

document.getElementById("addBtn").onclick = addTask;

document.querySelectorAll(".filters button").forEach(btn => {
  btn.onclick = () => {
    filter = btn.dataset.filter;
    render();
  };
});

function save() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTask() {
  const text = input.value.trim();
  if (!text) return alert("Wpisz zadanie!");

  tasks.push({
    id: Date.now(),
    text: text,
    priority: priority.value,
    done: false
  });

  input.value = "";
  update();
}

function toggleTask(id) {
  const t = tasks.find(t => t.id === id);
  t.done = !t.done;
  update();
}

function deleteTask(id) {
  tasks = tasks.filter(t => t.id !== id);
  update();
}

function update() {
  save();
  render();
}

function getTasks() {
  if (filter === "active") return tasks.filter(t => !t.done);
  if (filter === "done") return tasks.filter(t => t.done);
  return tasks;
}

function render() {
  list.innerHTML = "";

  getTasks().forEach(t => {
    const li = document.createElement("li");
    li.className = `${t.priority} ${t.done ? "done" : ""}`;

    li.innerHTML = `
      ${t.text}
      <button>❌</button>
    `;

    li.onclick = () => toggleTask(t.id);
    li.querySelector("button").onclick = (e) => {
      e.stopPropagation();
      deleteTask(t.id);
    };

    list.appendChild(li);
  });

  const done = tasks.filter(t => t.done).length;
  stats.textContent = `Zrobione: ${done} / ${tasks.length}`;
}

render();