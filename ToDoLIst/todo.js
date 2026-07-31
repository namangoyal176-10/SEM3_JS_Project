const input = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

addBtn.addEventListener("click", addTask);

function addTask() {

    const task = input.value.trim();

    if(task === ""){
        alert("Please enter a task");
        return;
    }

    const li = document.createElement("li");

    li.innerText = task;

    const deleteBtn = document.createElement("button");

    deleteBtn.innerText = "Delete";
    deleteBtn.classList.add("delete");

    deleteBtn.addEventListener("click", function(){
        li.remove();
    });

    li.appendChild(deleteBtn);

    taskList.appendChild(li);

    input.value = "";
}