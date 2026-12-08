
/* ==================================
   MY DAY PLANNER
   JavaScript
================================== */

// 1. Select HTML elements

const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const categoryInput = document.getElementById("categoryInput");
const priorityInput = document.getElementById("priorityInput");

const taskList = document.getElementById("taskList");
const emptyMessage = document.getElementById("emptyMessage");

const progressText = document.getElementById("progressText");
const taskCount = document.getElementById("taskCount");
const progressFill = document.getElementById("progressFill");
const motivation = document.getElementById("motivation");

const todayDate = document.getElementById("todayDate");
const filterButtons = document.querySelectorAll(".filter-btn");


// 2. Display today's date

const today = new Date();

todayDate.textContent = today.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric"
});


// 3. Load saved tasks from Local Storage

let tasks = JSON.parse(localStorage.getItem("myTasks")) || [];

let currentFilter = "all";


// 4. Save tasks to Local Storage

function saveTasks() {
    localStorage.setItem("myTasks", JSON.stringify(tasks));
}


// 5. Add a new task

taskForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const taskName = taskInput.value.trim();

    if (taskName === "") {
        return;
    }

    const newTask = {
        id: Date.now(),
        title: taskName,
        category: categoryInput.value,
        priority: priorityInput.value,
        completed: false
    };

    tasks.push(newTask);

    saveTasks();

    taskInput.value = "";

    renderTasks();

});


// 6. Display tasks on the website

function renderTasks() {

    taskList.innerHTML = "";

    let filteredTasks = tasks;

    // Filter active tasks
    if (currentFilter === "active") {
        filteredTasks = tasks.filter(function (task) {
            return !task.completed;
        });
    }

    // Filter completed tasks
    if (currentFilter === "completed") {
        filteredTasks = tasks.filter(function (task) {
            return task.completed;
        });
    }

    // Show empty message
    emptyMessage.style.display =
        filteredTasks.length === 0 ? "block" : "none";


    // Create each task
    filteredTasks.forEach(function (task) {

        const li = document.createElement("li");
        li.className = "task-item";

        if (task.completed) {
            li.classList.add("completed");
        }


        // Checkbox
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;
        checkbox.setAttribute("aria-label", "Complete task");


        // Task content
        const content = document.createElement("div");
        content.className = "task-content";

        const title = document.createElement("p");
        title.className = "task-title";
        title.textContent = task.title;

        const details = document.createElement("div");
        details.className = "task-details";


        // Category label
        const category = document.createElement("span");
        category.className = "category";
        category.textContent = task.category;


        // Priority label
        const priority = document.createElement("span");
        priority.className = "priority " + task.priority;
        priority.textContent = task.priority + " Priority";


        details.appendChild(category);
        details.appendChild(priority);

        content.appendChild(title);
        content.appendChild(details);


        // Edit button
        const editButton = document.createElement("button");
        editButton.className = "edit-btn";
        editButton.textContent = "Edit";


        // Delete button
        const deleteButton = document.createElement("button");
        deleteButton.className = "delete-btn";
        deleteButton.textContent = "Delete";


        // Action buttons container
        const actions = document.createElement("div");
        actions.className = "task-actions";

        actions.appendChild(editButton);
        actions.appendChild(deleteButton);


        // Add everything to the task
        li.appendChild(checkbox);
        li.appendChild(content);
        li.appendChild(actions);

        taskList.appendChild(li);


        // 7. Complete or uncomplete a task

        checkbox.addEventListener("change", function () {

            task.completed = checkbox.checked;

            saveTasks();

            renderTasks();

        });


        // 8. Edit a task

        editButton.addEventListener("click", function () {

            const newTitle = prompt(
                "Edit your task:",
                task.title
            );

            if (newTitle !== null && newTitle.trim() !== "") {

                task.title = newTitle.trim();

                saveTasks();

                renderTasks();

            }

        });


        // 9. Delete a task

        deleteButton.addEventListener("click", function () {

            const confirmDelete = confirm(
                "Are you sure you want to delete this task?"
            );

            if (confirmDelete) {

                tasks = tasks.filter(function (item) {
                    return item.id !== task.id;
                });

                saveTasks();

                renderTasks();

            }

        });

    });


    // 10. Update daily progress

    updateProgress();

}


// 11. Calculate progress

function updateProgress() {

    const totalTasks = tasks.length;

    const completedTasks = tasks.filter(function (task) {
        return task.completed;
    }).length;


    let percentage = 0;

    if (totalTasks > 0) {
        percentage = Math.round(
            (completedTasks / totalTasks) * 100
        );
    }


    progressText.textContent = percentage + "% completed";

    taskCount.textContent =
        completedTasks + " / " + totalTasks + " tasks";

    progressFill.style.width = percentage + "%";


    // Motivational messages

    if (totalTasks === 0) {

        motivation.textContent =
            "Start your day with one small task.";

    } else if (percentage === 100) {

        motivation.textContent =
            "Amazing! You completed all your tasks today! 🌷";

    } else if (percentage >= 50) {

        motivation.textContent =
            "You are making great progress. Keep going!";

    } else {

        motivation.textContent =
            "Every small step brings you closer to your goals.";

    }

}


// 12. Filter tasks

filterButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        currentFilter = button.dataset.filter;


        // Remove active style from all buttons
        filterButtons.forEach(function (btn) {
            btn.classList.remove("active");
        });


        // Add active style to selected button
        button.classList.add("active");


        renderTasks();

    });

});


// 13. Display saved tasks when website opens

renderTasks();
