// append chaild method


// const todoItem = document.querySelector(".todo-list");
// const li = document.createElement("li");
// li.textContent = "New Todo";
// todoItem.insertBefore(li);
// console.log(todoItem);

// insert before 
// const todoList = document.querySelector(".todo-list");
// const li = document.createElement("Li");
// const refarnce = document.querySelector(".list-item");
// li.textContent = "My new todo";
// todoList.insertBefore(li, refarnce);

// replace child 

// Selected element 
const todoList = document.querySelector(".todo-list");
// new creating element 
const li = document.createElement("Li");
li.textContent = "My new todo";
// referance element 
const refarnce = document.querySelector(".list-item");
todoList.removeChild(refarnce);