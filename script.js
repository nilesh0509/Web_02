(function () {
  "use strict";

  // ─── DOM refs ───
  const taskInput = document.getElementById("taskInput");
  const addBtn = document.getElementById("addBtn");
  const taskList = document.getElementById("taskList");
  const taskCount = document.getElementById("taskCount");

  // ─── State ───
  let tasks = [];

  // ─── Helpers ───
  function updateStats() {
    const total = tasks.length;
    taskCount.textContent = total;
  }

  // ─── Render ───
  function render() {
    // Clear list
    taskList.innerHTML = "";

    if (tasks.length === 0) {
      // Empty state
      const empty = document.createElement("li");
      empty.className = "empty-state";
      empty.innerHTML = `
                        <i class="fas fa-clipboard-list"></i>
                        <p>Nothing here yet</p>
                        <small>Add a task to get started ✨</small>
                    `;
      taskList.appendChild(empty);
      updateStats();
      return;
    }

    // Build task items
    tasks.forEach((task, index) => {
      const li = document.createElement("li");
      li.className = "task-item" + (task.completed ? " completed" : "");
      li.dataset.index = index;

      // Checkbox
      const check = document.createElement("span");
      check.className = "task-check";
      check.innerHTML = `<i class="fas fa-check"></i>`;
      check.addEventListener("click", function (e) {
        e.stopPropagation();
        toggleTask(index);
      });

      // Text
      const text = document.createElement("span");
      text.className = "task-text";
      text.textContent = task.text;

      // Delete button
      const del = document.createElement("button");
      del.className = "task-delete";
      del.innerHTML = `<i class="fas fa-trash-alt"></i>`;
      del.addEventListener("click", function (e) {
        e.stopPropagation();
        deleteTask(index);
      });

      li.appendChild(check);
      li.appendChild(text);
      li.appendChild(del);

      // Click on whole item toggles (except buttons)
      li.addEventListener("click", function (e) {
        // Ignore if click was on button or check (they already handle)
        if (e.target.closest(".task-delete") || e.target.closest(".task-check"))
          return;
        toggleTask(index);
      });

      taskList.appendChild(li);
    });

    updateStats();
  }

  // ─── CRUD ───
  function addTask() {
    const raw = taskInput.value.trim();
    if (raw === "") {
      taskInput.focus();
      // subtle shake feedback?
      taskInput.style.borderColor = "#ef4444";
      setTimeout(() => {
        taskInput.style.borderColor = "";
      }, 500);
      return;
    }

    tasks.push({
      text: raw,
      completed: false,
    });

    taskInput.value = "";
    taskInput.focus();
    render();
  }

  function toggleTask(index) {
    if (index < 0 || index >= tasks.length) return;
    tasks[index].completed = !tasks[index].completed;
    render();
  }

  function deleteTask(index) {
    if (index < 0 || index >= tasks.length) return;
    tasks.splice(index, 1);
    render();
  }

  // ─── Event listeners ───
  addBtn.addEventListener("click", addTask);

  taskInput.addEventListener("keydown", function (e) {
    if (e.key === "Enter") {
      e.preventDefault();
      addTask();
    }
  });

  render();
})();
