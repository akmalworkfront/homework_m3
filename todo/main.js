const inputElem = document.querySelector("#taskInput");
const createElem = document.querySelector("#addBtn");
const tasksListElem = document.querySelector("#list");
const filterAllElem = document.querySelector(".filter-all");
const filterActiveElem = document.querySelector(".filter-active");
const filterCompletedElem = document.querySelector(".filter-completed");

let tasks = JSON.parse(localStorage("tasks", JSON.stringify("tasks"))) ?? [];

const render = () => {
  tasksListElem.innerHTML = "";

  tasks.forEach((taskParam) => {
    const value = taskParam.name.trim();
    console.log(value);

    if (!value) return alert("Значение не должно быть пустым!");

    localStorage.setItem("tasks", JSON.stringify(tasks));

    const task = document.createElement("div");
    task.setAttribute("class", "task");
    tasksListElem.append(task);

    const button = document.createElement("button");
    button.setAttribute("class", "checkbox");
    task.append(button);

    const taskStatus = document.createElement("div");
    taskStatus.setAttribute("class", "task-status");
    button.append(taskStatus);

    const taskName = document.createElement("div");
    taskName.setAttribute("class", "text");
    task.append(taskName);
    taskName.innerText = value;

    const action = document.createElement("div");
    action.setAttribute("class", "action");
    task.append(action);

    const buttonDelete = document.createElement("button");
    action.append(buttonDelete);
    buttonDelete.innerText = "delete";

    const editButton = document.createElement("button");
    action.append(editButton);
    editButton.innerText = "edit";

    const deleteTask = () => {
      tasks = tasks.filter((currTask) => currTask.name !== taskParam.name);
      render();
    };

    const editTask = () => {
      const newTaskName = prompt("Измените название задачи").trim();

      if (newTaskName) {
        taskName.innerText = newTaskName;
      }
    };

    // if (!taskParam.isCompleted) {
    //   taskStatus.style.backgroundColor = "transparent";
    //   taskName.style.textDecoration = "none";
    // } else {
    //   taskStatus.style.backgroundColor = "green";
    //   taskName.style.textDecoration = "line-through";
    // }

    const handleTask = () => {};

    buttonDelete.addEventListener("click", deleteTask);
    editButton.addEventListener("click", editTask);
    button.addEventListener("click", handleTask);
  });
};

createElem.addEventListener("click", () => {
  tasks.push({
    name: inputElem.value,
    isCompleted: false,
  });

  render();
});
