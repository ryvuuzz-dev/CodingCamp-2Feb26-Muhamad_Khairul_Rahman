const form = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const dateInput = document.getElementById("dateInput");
const taskList = document.getElementById("taskList");

let tasks = [];

form.addEventListener("submit", e => {
  e.preventDefault();

  if (!taskInput.value || !dateInput.value) {
    alert("Isi semua kolom!");
    return;
  }

  tasks.push({
    text: taskInput.value,
    date: dateInput.value,
    hide: false
  });

  taskInput.value = "";
  dateInput.value = "";

  render(tasks);
});

function render(data) {
  taskList.innerHTML = "";

  if (data.length === 0) {
    taskList.innerHTML = `<li class="empty">No tasks found</li>`;
    return;
  }

  data.forEach((t, i) => {
    const li = document.createElement("li");
    if (t.done) li.classList.add("done");

    li.innerHTML = `
      <span>${t.text}<br><small>${t.date}</small></span>
      <div>
        <button onclick="toggle(${i})">✓</button>
        <button onclick="removeTask(${i})">✕</button>
      </div>
    `;

    taskList.appendChild(li);
  });
}

function toggle(i) {
  tasks[i].done = !tasks[i].done;
  render(tasks);
}

function removeTask(i) {
  tasks.splice(i, 1);
  render(tasks);
}+

function viewTasks () {
 taskList.style.display = "block";
}

function hideTasks () {
    taskList.style.display = "none";
}