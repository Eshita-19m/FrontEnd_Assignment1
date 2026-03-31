// 1. Load existing history from LocalStorage or start with an empty list
let taskList = JSON.parse(localStorage.getItem("todo_history")) || [];

const todoForm = document.getElementById("todo-form");
const taskBody = document.getElementById("task-body");

// 2. Automatically show saved tasks when the page loads
window.addEventListener("DOMContentLoaded", renderTable);

todoForm.addEventListener("submit", function(e) {
    e.preventDefault();
    
    const taskValue = document.getElementById("task").value.trim();
    const priorityValue = document.getElementById("priority").value;

    if (taskValue === "" || priorityValue === "") {
        alert("Please provide both a task and a priority.");
        return;
    }

    // 3. Create a Task Object with a unique ID for precise recording
    const newTask = {
        id: Date.now(), // Unique identifier
        name: taskValue,
        priority: priorityValue,
        completed: false
    };

    taskList.push(newTask);
    syncAndSave(); // Save to browser memory
    renderTable(); // Update the UI
    todoForm.reset();
});

// 4. Function to save the current taskList to LocalStorage
function syncAndSave() {
    localStorage.setItem("todo_history", JSON.stringify(taskList));
}

// 5. Function to draw the table and handle interactions
function renderTable() {
    taskBody.innerHTML = ""; // Clear the table first

    taskList.forEach((task) => {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>
                <input type="checkbox" class="complete-check" ${task.completed ? "checked" : ""}>
            </td>
            <td class="task-text ${task.completed ? "completed-task" : ""}">
                ${task.name}
            </td>
            <td>${task.priority}</td>
            <td><button class="del-btn">Remove</button></td>
        `;

        // Checkbox logic: Updates the record and saves
        row.querySelector(".complete-check").addEventListener("change", () => {
            task.completed = !task.completed;
            syncAndSave();
            renderTable();
        });

        // Delete logic: Removes from history and saves
        row.querySelector(".del-btn").addEventListener("click", () => {
            taskList = taskList.filter(t => t.id !== task.id);
            syncAndSave();
            renderTable();
        });

        taskBody.appendChild(row);
    });
}