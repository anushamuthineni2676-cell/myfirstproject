const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const filterButtons = document.querySelectorAll(".filters button");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";

// Save data
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Render tasks
function renderTasks() {

    taskList.innerHTML = "";

    let filtered = tasks.filter(task => {

        if (currentFilter === "active")
            return !task.completed;

        if (currentFilter === "completed")
            return task.completed;

        return true;

    });

    filtered.forEach(task => {

        const li = document.createElement("li");

        li.dataset.id = task.id;

        if (task.completed)
            li.classList.add("completed");

        li.innerHTML = `

        <span>${task.text}</span>

        <div class="actions">

        <button class="toggle">
        ${task.completed ? "Undo" : "Done"}
        </button>

        <button class="edit">
        Edit
        </button>

        <button class="delete">
        Delete
        </button>

        </div>

        `;

        taskList.appendChild(li);

    });

}

// Add task
function addTask() {

    const text = taskInput.value.trim();

    if (text === "")
        return;

    tasks.push({

        id: Date.now(),

        text,

        completed:false

    });

    saveTasks();

    renderTasks();

    taskInput.value = "";

}

addBtn.addEventListener("click", addTask);

taskInput.addEventListener("keypress", e => {

    if (e.key === "Enter")
        addTask();

});

// Event Delegation
taskList.addEventListener("click", e => {

    const li = e.target.closest("li");

    if (!li)
        return;

    const id = Number(li.dataset.id);

    const task = tasks.find(t => t.id === id);

    if (e.target.classList.contains("toggle")) {

        task.completed = !task.completed;

    }

    else if (e.target.classList.contains("delete")) {

        tasks = tasks.filter(t => t.id !== id);

    }

    else if (e.target.classList.contains("edit")) {

        const updated = prompt("Edit Task", task.text);

        if (updated !== null && updated.trim() !== "") {

            task.text = updated.trim();

        }

    }

    saveTasks();

    renderTasks();

});

// Filters
filterButtons.forEach(btn => {

    btn.addEventListener("click", () => {

        filterButtons.forEach(b =>
            b.classList.remove("active"));

        btn.classList.add("active");

        currentFilter = btn.dataset.filter;

        renderTasks();

    });

});

renderTasks();