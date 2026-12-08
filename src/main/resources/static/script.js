
const API_URL = "/tasks";

const taskInput = document.getElementById("taskInput");
const taskForm = document.getElementById("taskForm");
const taskList = document.getElementById("taskList");
const message = document.getElementById("message");

// Display today's date
document.getElementById("todayDate").textContent =
    new Date().toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric"
    });

// Show messages
function showMessage(text, type) {
    message.textContent = text;
    message.className = "message " + type;
}

// Get all tasks
async function loadTasks() {
    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Unable to load tasks");
        }

        const tasks = await response.json();

        displayTasks(tasks);

    } catch (error) {
        taskList.textContent = "Unable to connect to the server. Please start Spring Boot.";
        taskList.className = "task-list empty-state";
    }
}

// Display tasks
function displayTasks(tasks) {

    taskList.innerHTML = "";

    const total = tasks.length;
    const completed = tasks.filter(t => t.completed).length;
    const pending = total - completed;

    document.getElementById("totalTasks").textContent = total;
    document.getElementById("pendingTasks").textContent = pending;
    document.getElementById("completedTasks").textContent = completed;
    document.getElementById("taskCount").textContent =
        total + (total === 1 ? " task" : " tasks");

    if (total === 0) {
        const empty = document.createElement("div");
        empty.className = "empty-state";
        empty.textContent = "No tasks yet. Add your first task to get started!";
        taskList.appendChild(empty);
        return;
    }

    tasks.forEach(task => {

        const row = document.createElement("div");
        row.className = "task-row";

        const info = document.createElement("div");
        info.className = "task-info";

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;
        checkbox.setAttribute("aria-label", "Mark task complete");

        checkbox.addEventListener("change", async () => {
            await updateTask(task.id, checkbox.checked);
        });

        const title = document.createElement("span");
        title.className = "task-title";

        if (task.completed) {
            title.classList.add("completed");
        }

        title.textContent = task.title;

        info.appendChild(checkbox);
        info.appendChild(title);

        const actions = document.createElement("div");
        actions.className = "task-actions";

        const status = document.createElement("span");
        status.className = "status";

        if (task.completed) {
            status.classList.add("done");
            status.textContent = "Completed";
        } else {
            status.textContent = "Pending";
        }

        const deleteButton = document.createElement("button");
        deleteButton.className = "delete-btn";
        deleteButton.textContent = "Delete";
        deleteButton.setAttribute("aria-label", "Delete " + task.title);

        deleteButton.addEventListener("click", async () => {
            await deleteTask(task.id);
        });

        actions.appendChild(status);
        actions.appendChild(deleteButton);

        row.appendChild(info);
        row.appendChild(actions);

        taskList.appendChild(row);
    });
}

// Add new task
taskForm.addEventListener("submit", async function(event) {

    event.preventDefault();

    const title = taskInput.value.trim();

    if (!title) {
        showMessage("Please enter a task title!", "error");
        taskInput.focus();
        return;
    }

    try {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ title: title })
        });

        if (!response.ok) {
            throw new Error("Unable to add task");
        }

        taskInput.value = "";
        showMessage("Task added successfully!", "success");

        await loadTasks();

    } catch (error) {
        showMessage("Could not add task. Please try again.", "error");
    }
});

// Update task completion
async function updateTask(id, completed) {

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ completed: completed })
        });

        if (!response.ok) {
            throw new Error("Unable to update task");
        }

        showMessage("Task status updated!", "success");
        await loadTasks();

    } catch (error) {
        showMessage("Could not update task.", "error");
        await loadTasks();
    }
}

// Delete task
async function deleteTask(id) {

    if (!confirm("Are you sure you want to delete this task?")) {
        return;
    }

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });

        if (!response.ok) {
            throw new Error("Unable to delete task");
        }

        showMessage("Task deleted successfully!", "success");
        await loadTasks();

    } catch (error) {
        showMessage("Could not delete task.", "error");
    }
}

// Load tasks when page opens
loadTasks();
