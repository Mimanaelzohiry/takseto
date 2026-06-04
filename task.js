let productsInput = document.querySelector("#exampleInputEmail1");
let add = document.querySelector(".add");
let search = document.querySelector("#exampleDataList");
let list = document.querySelector(".list");
let clear = document.querySelector(".clear")
let sort = document.querySelector(".sort");
let ProductsList = [];

add.addEventListener("click", function () {
    let product = productsInput.value;

    if (product == "") { return; }

    ProductsList.push(product);

    productsInput.value = "";
    let li = document.createElement("li");
    li.innerHTML = product +
        `<div class="icon" ><i class="fa-solid fa-pen pen" ></i> <i class="fa-solid fa-trash delet"></i></div> `
    list.appendChild(li);
});

clear.addEventListener("click", function () {
    list.innerHTML = "";
});

list.addEventListener("click", function (e) {

    if (e.target.classList.contains("delet")) {

        ProductsList.pop();

        e.target.closest("li").remove();

    }

});
//ليه هنا لازم اعمل لليست مينقعش اعمل للعنصر بس؟

sort.addEventListener("click",function(){

ProductsList.sort();
});
// دا الحل بتاعي اللي مرضيش يشتغل عملته تحت بشات جي بي تي 

sort.addEventListener("click", function () {

    ProductsList.sort();

    list.innerHTML = "";

    for (let i = 0; i < ProductsList.length; i++) {

        let li = document.createElement("li");

        li.innerHTML = ProductsList[i] +
        `<div class="icon">
            <i class="fa-solid fa-pen pen"></i>
            <i class="fa-solid fa-trash delet"></i>
        </div>`;

        list.appendChild(li);
    }

});






