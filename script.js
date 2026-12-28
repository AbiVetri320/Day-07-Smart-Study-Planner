
const form = document.getElementById("studyForm");
const taskContainer = document.getElementById("taskContainer");

let tasks = JSON.parse(localStorage.getItem("studyTasks")) || [];


document.getElementById("today").textContent =
    new Date().toDateString();


form.addEventListener("submit", function(event) {

    event.preventDefault();

    const task = {
        id: Date.now(),
        name: document.getElementById("taskName").value,
        subject: document.getElementById("subject").value,
        deadline: document.getElementById("deadline").value,
        priority: document.getElementById("priority").value,
        completed: false
    };

    tasks.push(task);

    saveTasks();
    displayTasks();

    form.reset();
});


function saveTasks() {
    localStorage.setItem("studyTasks", JSON.stringify(tasks));
}


function displayTasks() {

    taskContainer.innerHTML = "";

    if (tasks.length === 0) {
        taskContainer.innerHTML =
            '<p class="empty">No tasks added yet. Start planning!</p>';
    }

    tasks.forEach(function(task) {

        const card = document.createElement("div");
        card.className = "task-card";

        if (task.completed) {
            card.classList.add("completed");
        }

        const info = document.createElement("div");
        info.className = "task-info";

        const heading = document.createElement("h3");
        heading.textContent = task.name;

        const subject = document.createElement("p");
        subject.textContent = "Subject: " + task.subject;

        const deadline = document.createElement("p");
        deadline.textContent = "Deadline: " + task.deadline;

        const priority = document.createElement("p");
        priority.textContent = "Priority: " + task.priority;

        info.append(heading, subject, deadline, priority);

        const actions = document.createElement("div");
        actions.className = "task-actions";

        const completeButton = document.createElement("button");
        completeButton.textContent =
            task.completed ? "Undo" : "Complete";

        completeButton.addEventListener("click", function() {
            task.completed = !task.completed;
            saveTasks();
            displayTasks();
        });

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";

        deleteButton.addEventListener("click", function() {
            tasks = tasks.filter(function(item) {
                return item.id !== task.id;
            });

            saveTasks();
            displayTasks();
        });

        actions.append(completeButton, deleteButton);

        card.append(info, actions);
        taskContainer.appendChild(card);

    });

    updateProgress();
}


function updateProgress() {

    const total = tasks.length;

    const completed = tasks.filter(function(task) {
        return task.completed;
    }).length;

    const pending = total - completed;

    const percentage = total === 0
        ? 0
        : Math.round((completed / total) * 100);

    document.getElementById("totalTasks").textContent = total;

    document.getElementById("completedTasks").textContent = completed;

    document.getElementById("pendingTasks").textContent = pending;

    document.getElementById("progressFill").style.width =
        percentage + "%";

    document.getElementById("progressText").textContent =
        percentage + "% completed";
}


displayTasks();
