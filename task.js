let task = document.querySelector("#task");
let add = document.getElementById("add");
let list = document.querySelector("#list");

add.addEventListener("click", addtask);

task.addEventListener("keydown", function e() {
    if (e.key === "Enter") {
        addtask();
    }

});

function addtask() {
    let li = document.createElement("li");
    let checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    let span = document.createElement("span");
    span.textContent = task.value;
    let deleteBtn = document.createElement("button");
    deleteBtn.innerHTML = '<i class="fa-solid fa-trash-can"></i>';
    deleteBtn.onclick = function () {
        li.remove();
    };

    checkbox.classList.add("check-box");
deleteBtn.classList.add("delet");
    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(deleteBtn);
    list.appendChild(li);
    task.value = "";

    checkbox.onclick = function () {
        if (this.checked) {
            span.style.textDecoration = 'line-through';
        }
        else {
            span.style.textDecoration = 'none';
        }
    };



};
