document.addEventListener("DOMContentLoaded", loadTasks);

const taskForm = document.getElementById("task-form");
const taskInput = document.getElementById("task-input");
const taskList = document.getElementById("task-list");

taskForm.addEventListener("submit", function(e) {
    e.preventDefault();
    addTask(taskInput.value);
    taskInput.value = "";
});

function addTask(taskText) {
    if (taskText.trim() === "") return;

    const li = document.createElement("li");
    li.innerHTML = `
        <span class="task">${taskText}</span>
        <div class="actions">
            <button onclick="editTask(this)">✏️</button>
            <button onclick="deleteTask(this)">🗑️</button>
            <button onclick="toggleComplete(this)">✅</button>
        </div>
    `;

    taskList.appendChild(li);
    saveTasks();
}

function editTask(button) {
    const li = button.closest("li");
    const taskSpan = li.querySelector(".task");
    const newTask = prompt("Edit task:", taskSpan.textContent);
    if (newTask) {
        taskSpan.textContent = newTask;
        saveTasks();
    }
}

function deleteTask(button) {
    button.closest("li").remove();
    saveTasks();
}

function toggleComplete(button) {
    const li = button.closest("li");
    li.classList.toggle("completed");
    saveTasks();
}

function saveTasks() {
    const tasks = [];
    document.querySelectorAll("#task-list li").forEach(li => {
        tasks.push({
            text: li.querySelector(".task").textContent,
            completed: li.classList.contains("completed")
        });
    });
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasks() {
    const saved = JSON.parse(localStorage.getItem("tasks")) || [];
    saved.forEach(task => {
        addTask(task.text);
        if (task.completed) {
            taskList.lastElementChild.classList.add("completed");
        }
    });
}
