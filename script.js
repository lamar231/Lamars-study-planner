let tasks = [
    { name: "Revise algebra chapter 3", subject: "MATH", dueDate: "2026-12-20", done: false },
    { name: "Write book review", subject: "ENGLISH", dueDate: "2026-12-22", done: false },
    { name: "Finish IT project", subject: "COMPUTER SCIENCE", dueDate: "2026-12-28", done: false }
];

function renderTasks() {
    const tableBody = document.getElementById("taskTable");
    tableBody.innerHTML = "";

    tasks.forEach((task, index) => {
        const row = document.createElement("tr");
        if (task.done) {
            row.classList.add("done-task");
        }

        row.innerHTML = `
            <td>
                <input type="checkbox" ${task.done ? "checked" : ""} onchange="toggleTask(${index})">
            </td>
            <td>${task.name}</td>
            <td>${task.subject}</td>
            <td>${task.dueDate}</td>
            <td>
                <button class="btn btn-danger btn-sm" onclick="deleteTask(${index})">Delete</button>
            </td>
        `;
        tableBody.appendChild(row);
    });
}

function addTask() {
    const nameInput = document.getElementById("taskName");
    const subjectInput = document.getElementById("subject");
    const dateInput = document.getElementById("dueDate");
    const errorMsg = document.getElementById("errorMsg");

    const name = nameInput.value.trim();
    const subject = subjectInput.value;
    const dueDate = dateInput.value;

    if (!name || !dueDate) {
        errorMsg.textContent = "Please enter both a task name and a due date.";
        return;
    }

    errorMsg.textContent = "";
    tasks.push({ name, subject, dueDate, done: false });

    nameInput.value = "";
    dateInput.value = "";
    renderTasks();
}

function toggleTask(index) {
    tasks[index].done = !tasks[index].done;
    renderTasks();
}

function deleteTask(index) {
    tasks.splice(index, 1);
    renderTasks();
}

renderTasks();
