
// {
  //   /* 
  //   <div class="task">
  //     <button class="checkbox">
  //       <div class="task-status"></div>
  //     </button>
  //     <div class="text">
  //       123
  //     </div>
  //   </div> 
  //   */
  // }

  // createElem.addEventListener("click", () => {
    //   const value = inputElem.value.trim();
    //   console.log(value);
    
    //   if (!value) return alert("Значение не должно быть пустым!");
    
    //   const task = document.createElement("div");
//   task.setAttribute("class", "task");
//   tasksListElem.append(task);

//   const button = document.createElement("button");
//   button.setAttribute("class", "checkbox");
//   task.append(button);

//   const taskStatus = document.createElement("div");
//   taskStatus.setAttribute("class", "task-status");
//   button.append(taskStatus);

//   const taskName = document.createElement("div");
//   taskName.setAttribute("class", "text");
//   task.append(taskName);
//   taskName.innerText = value;

//   const action = document.createElement("div");
//   action.setAttribute("class", "action");
//   task.append(action);

//   const buttonDelete = document.createElement("button");
//   action.append(buttonDelete);
//   buttonDelete.innerText = "delete";

//   const editButton = document.createElement("button");
//   action.append(editButton);
//   editButton.innerText = "edit";

//   const deleteTask = () => {
  //     task.remove();
  //   };
  
  //   const editTask = () => {
    //     const newTaskName = prompt("Измените название задачи").trim();
    
    //     if (newTaskName) {
      //       taskName.innerText = newTaskName;
      //     }
      //   };
      
      //   const handleTask = () => {
        //     if (taskStatus.style.backgroundColor === "green") {
          //       taskStatus.style.backgroundColor = "transparent";
          //       taskName.style.textDecoration = "none";
          //     } else {
            //       taskStatus.style.backgroundColor = "green";
            //       taskName.style.textDecoration = "line-through";
            //     }
//   };

//   buttonDelete.addEventListener("click", deleteTask);
//   editButton.addEventListener("click", editTask);
//   button.addEventListener("click", handleTask);
// });

const inputElem = document.querySelector("#taskInput");
const createElem = document.querySelector("#addBtn");
const tasksListElem = document.querySelector("#list");

let tasks = []

const render = () => {
tasks.forEach(taskParam => {
  
});
};

createElem.addEventListener("click", () => {
  tasks.push({
    name: inputElem.value,
    isCompledet: false
  });
  
  console.log(tasks) 
})

