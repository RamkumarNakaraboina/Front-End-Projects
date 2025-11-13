const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

// Array of colors for random selection
const colors = ["red", "green", "blue", "purple"];

// Load tasks from localStorage
function loadTasks() {
  const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.forEach((task) => createTaskElement(task.text, task.completed));
}

// task element with buttons
function createTaskElement(text, completed = false) {
  const li = document.createElement("li");
  li.textContent = text;
  li.style.color = colors[Math.floor(Math.random() * colors.length)];
  if (completed) li.classList.add("completed");

  // buttons
  const doneBtn = document.createElement("button");
  doneBtn.textContent = "Done";
  doneBtn.className = "task-btn";

  const editBtn = document.createElement("button");
  editBtn.textContent = "edit";
  editBtn.className = "task-btn";

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";
  deleteBtn.className = "task-btn";

  // Button container
  const btnContainer = document.createElement("div");
  btnContainer.className = "btn-container";
  btnContainer.appendChild(doneBtn);
  btnContainer.appendChild(editBtn);
  btnContainer.appendChild(deleteBtn);

  // Append to li
  li.appendChild(btnContainer);
  taskList.appendChild(li);

  // Toggle completion
  doneBtn.addEventListener("click", () => {
    li.classList.toggle("completed");
    saveTasks();
  });

  // Edit task
  editBtn.addEventListener("click", () => {
    const newText = prompt("Edit task:", li.firstChild.textContent);
    if (newText && newText.trim() !== "") {
      li.firstChild.textContent = newText.trim();
      saveTasks();
    }
  });

  // Delete task
  deleteBtn.addEventListener("click", () => {
    li.remove();
    saveTasks();
  });
}

// Save tasks to localStorage
function saveTasks() {
  const tasks = [];
  taskList.querySelectorAll("li").forEach((li) => {
    tasks.push({
      text: li.firstChild.textContent,
      completed: li.classList.contains("completed"),
    });
  });
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Add task on button click
addBtn.addEventListener("click", () => {
  if (taskInput.value.trim() !== "") {
    createTaskElement(taskInput.value.trim());
    saveTasks();
    taskInput.value = "";
  }
});

// Add task on Enter key
taskInput.addEventListener("keypress", (event) => {
  if (event.key === "Enter" && taskInput.value.trim() !== "") {
    createTaskElement(taskInput.value.trim());
    saveTasks();
    taskInput.value = "";
  }
});

// Load tasks on page load
loadTasks();
