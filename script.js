
const addTaskBtn = document.getElementById("add-task");
const taskList = document.getElementById("task-list");


window.onload = loadTasks;

function loadTasks() {
  const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.forEach(task => renderTask(task.title, task.date, task.desc, task.completed));
}


function saveTasks() {
  const tasks = [];
  document.querySelectorAll(".task").forEach(taskEl => {
    tasks.push({
      title: taskEl.querySelector(".task-title").innerText,
      date: taskEl.querySelector(".task-date").innerText,
      desc: taskEl.querySelector(".task-desc").innerText,
      completed: taskEl.classList.contains("completed")
    });
  });
  localStorage.setItem("tasks", JSON.stringify(tasks));
}


addTaskBtn.addEventListener("click", () => {
  const title = document.getElementById("task-title").value.trim();
  const date = document.getElementById("task-date").value;
  const desc = document.getElementById("task-desc").value.trim();

  if (title === "") {
    alert("⚠️ Please enter a task title!");
    return;
  }

  renderTask(title, date ? new Date(date).toLocaleString() : "No deadline", desc, false);


  document.getElementById("task-title").value = "";
  document.getElementById("task-date").value = "";
  document.getElementById("task-desc").value = "";

  saveTasks();
});


function renderTask(title, date, desc, completed) {
  const li = document.createElement("li");
  li.classList.add("task");
  if (completed) li.classList.add("completed");

  li.innerHTML = `
    <div class="task-details">
      <div class="task-title">${title}</div>
      <div class="task-date">${date}</div>
      <div class="task-desc">${desc}</div>
    </div>
    <div class="task-actions">
      <button class="complete">✔️</button>
      <button class="edit">✏️</button>
      <button class="delete">🗑️</button>
    </div>
  `;


  li.querySelector(".complete").addEventListener("click", () => {
    li.classList.toggle("completed");
    saveTasks();
  });

  li.querySelector(".edit").addEventListener("click", () => {
    document.getElementById("task-title").value = title;
    document.getElementById("task-date").value = date !== "No deadline" ? new Date(date).toISOString().slice(0,16) : "";
    document.getElementById("task-desc").value = desc;
    li.remove();
    saveTasks();
  });

  li.querySelector(".delete").addEventListener("click", () => {
    li.remove();
    saveTasks();
  });

  taskList.appendChild(li);
}
