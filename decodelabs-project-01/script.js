(() => {
  "use strict";

  const taskForm = document.querySelector("#task-form");
  const taskInput = document.querySelector("#task-input");
  const taskList = document.querySelector("#task-list");
  const emptyState = document.querySelector("#empty-state");
  const liveRegion = document.querySelector("#live-region");
  const toast = document.querySelector("#toast");
  const themeToggle = document.querySelector("#theme-toggle");
  const noteInput = document.querySelector("#note-input");
  const noteStatus = document.querySelector("#note-status");
  const charCount = document.querySelector("#char-count");

  let nextId = 5;
  let toastTimer;

  const announce = (message) => { liveRegion.textContent = message; };
  const showToast = (message) => {
    toast.textContent = message;
    toast.classList.add("show");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove("show"), 2400);
  };

  function updateProgress() {
    const items = [...taskList.querySelectorAll(".task-item")];
    const completed = items.filter(item => item.classList.contains("is-complete")).length;
    const total = items.length;
    const percent = total ? Math.round((completed / total) * 100) : 0;
    document.querySelector("#progress-number").textContent = `${percent}%`;
    document.querySelector("#progress-caption").textContent =
      total === 0 ? "A blank canvas" : percent === 100 ? "All done. Beautiful work." : percent === 0 ? "A fresh start" : "You're making progress";
    document.querySelector("#progress-fill").style.width = `${percent}%`;
    const bar = document.querySelector("#progress-bar");
    bar.setAttribute("aria-valuenow", String(percent));
    document.querySelector("#completed-count").textContent = `${completed} of ${total} tasks complete`;
    document.querySelector("#task-total").textContent = String(total).padStart(2, "0");
    document.querySelector("#nav-count").textContent = String(total - completed);
    emptyState.hidden = total !== 0;
  }

  function createTask(name) {
    const item = document.createElement("li");
    item.className = "task-item";
    item.dataset.id = String(nextId++);
    const label = document.createElement("label");
    label.className = "task-check";
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "task-checkbox";
    checkbox.setAttribute("aria-label", `Complete ${name}`);
    const custom = document.createElement("span");
    custom.className = "custom-check";
    custom.setAttribute("aria-hidden", "true");
    label.append(checkbox, custom);

    const taskName = document.createElement("span");
    taskName.className = "task-name";
    taskName.textContent = name;

    const tag = document.createElement("span");
    tag.className = "task-tag tag-personal";
    tag.textContent = "NEW";

    const time = document.createElement("span");
    time.className = "task-time";
    time.textContent = "ANYTIME";

    const remove = document.createElement("button");
    remove.className = "delete-task";
    remove.type = "button";
    remove.setAttribute("aria-label", `Delete ${name}`);
    remove.textContent = "×";
    item.append(label, taskName, tag, time, remove);
    taskList.append(item);
  }

  taskForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = taskInput.value.trim();
    if (!name) {
      taskInput.setAttribute("aria-invalid", "true");
      taskInput.focus();
      return;
    }
    taskInput.removeAttribute("aria-invalid");
    createTask(name);
    taskInput.value = "";
    updateProgress();
    announce(`Task added: ${name}`);
    showToast("Task added to your day.");
  });

  taskList.addEventListener("change", (event) => {
    if (!event.target.matches(".task-checkbox")) return;
    const item = event.target.closest(".task-item");
    item.classList.toggle("is-complete", event.target.checked);
    updateProgress();
    announce(event.target.checked ? `${item.querySelector(".task-name").textContent} completed` : "Task marked as incomplete");
  });

  taskList.addEventListener("click", (event) => {
    const button = event.target.closest(".delete-task");
    if (!button) return;
    const item = button.closest(".task-item");
    const name = item.querySelector(".task-name").textContent;
    item.remove();
    updateProgress();
    announce(`Deleted task: ${name}`);
    showToast("Task removed.");
  });

  document.querySelector("#clear-completed").addEventListener("click", () => {
    const completed = taskList.querySelectorAll(".task-item.is-complete");
    const count = completed.length;
    completed.forEach(item => item.remove());
    updateProgress();
    showToast(count ? `${count} completed task${count === 1 ? "" : "s"} cleared.` : "No completed tasks to clear.");
    announce(`${count} completed tasks cleared`);
  });

  function applyTheme(theme) {
    document.body.classList.toggle("dark", theme === "dark");
    themeToggle.setAttribute("aria-label", theme === "dark" ? "Switch to light theme" : "Switch to dark theme");
    try { localStorage.setItem("daywell-theme", theme); } catch (_) { /* Storage may be disabled. */ }
  }
  let savedTheme = "light";
  try { savedTheme = localStorage.getItem("daywell-theme") || "light"; } catch (_) {}
  applyTheme(savedTheme);
  themeToggle.addEventListener("click", () => {
    const next = document.body.classList.contains("dark") ? "light" : "dark";
    applyTheme(next);
    showToast(`${next === "dark" ? "Dark" : "Light"} theme enabled.`);
  });

  let noteSaveTimer;
  try { noteInput.value = localStorage.getItem("daywell-note") || ""; } catch (_) {}
  function updateNoteCount() {
    charCount.textContent = `${noteInput.value.length} / 500`;
  }
  updateNoteCount();
  noteInput.addEventListener("input", () => {
    updateNoteCount();
    noteStatus.textContent = "Saving…";
    window.clearTimeout(noteSaveTimer);
    noteSaveTimer = window.setTimeout(() => {
      try {
        localStorage.setItem("daywell-note", noteInput.value);
        noteStatus.textContent = "Saved on this device";
      } catch (_) {
        noteStatus.textContent = "Unable to save in this browser";
      }
    }, 350);
  });

  const date = new Date();
  document.querySelector("#top-date").textContent = new Intl.DateTimeFormat("en", {
    weekday: "long", day: "numeric", month: "long"
  }).format(date).toUpperCase();

  updateProgress();
})();
