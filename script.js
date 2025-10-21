const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

addBtn.addEventListener("click", addTask);
taskInput.addEventListener("keypress", function (e) {
  if (e.key === "Enter") addTask();
});

function addTask() {
  const taskText = taskInput.value.trim();
  if (taskText === "") return alert("Please enter a task!");

  const li = document.createElement("li");

  const tickBtn = document.createElement("button");
  tickBtn.textContent = "✔️";
  tickBtn.classList.add("tickBtn");

  const taskSpan = document.createElement("span");
  taskSpan.textContent = taskText;

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "️🗑️";
  deleteBtn.classList.add("deleteBtn");

  tickBtn.addEventListener("click", function () {
    li.classList.toggle("completed");
  });

  deleteBtn.addEventListener("click", function () {
    li.remove();
  });

  li.appendChild(tickBtn);
  li.appendChild(taskSpan);
  li.appendChild(deleteBtn);

  taskList.appendChild(li);

  taskInput.value = "";
}
