const input = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

let tasks = JSON.parse(localStorage.getItem("tasks") || "[]");

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks() {
  taskList.innerHTML = "";

  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    if (task.done) li.classList.add("done");

    const span = document.createElement("span");
    span.textContent = task.text;
    span.onclick = () => {
      tasks[index].done = !tasks[index].done;
      saveTasks();
      renderTasks();
    };

    const del = document.createElement("button");
    del.textContent = "Delete";
    del.onclick = () => {
      tasks.splice(index, 1);
      saveTasks();
      renderTasks();
    };

    li.append(span, del);
    taskList.appendChild(li);
  });
}

function addTask() {
  const value = input.value.trim();
  if (!value) {
    alert("Please enter a task!");
    return;
  }

  tasks.push({ text: value, done: false });
  input.value = "";
  saveTasks();
  renderTasks();
}

input.addEventListener("keydown", event => {
  if (event.key === "Enter") addTask();
});

renderTasks();