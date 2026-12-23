const form = document.getElementById("task-form");
const input = document.getElementById("task-input");
const list = document.getElementById("task-list");
const emptyMessage = document.getElementById("empty-message");

const updateEmptyMessage = () => {
  emptyMessage.hidden = list.children.length > 0;
};

const addTask = (taskText) => {
  const item = document.createElement("li");
  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.setAttribute("aria-label", `Mark ${taskText} as completed`);

  const text = document.createElement("span");
  text.textContent = taskText;

  const deleteButton = document.createElement("button");
  deleteButton.type = "button";
  deleteButton.className = "delete";
  deleteButton.textContent = "Delete";
  deleteButton.setAttribute("aria-label", `Delete ${taskText}`);

  checkbox.addEventListener("change", () => {
    item.classList.toggle("completed", checkbox.checked);
  });
  deleteButton.addEventListener("click", () => {
    item.remove();
    updateEmptyMessage();
  });

  item.append(checkbox, text, deleteButton);
  list.append(item);
  updateEmptyMessage();
};

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const taskText = input.value.trim();
  if (!taskText) return;
  addTask(taskText);
  input.value = "";
  input.focus();
});
updateEmptyMessage();
