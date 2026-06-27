
const formTodo = document.querySelector(".form-todo");
const inputTodo = document.querySelector(".form-todo input[type='text']");
const todoList = document.querySelector(".todo-list")
formTodo.addEventListener("submit",(e)=>{
    // preventDefult is blocking to refrshing the page
    e.preventDefault();
    const newTodoText = inputTodo.value;
    const newLi = document.createElement("Li");
    const newLiInnerHtml = `
      <span class="text">${newTodoText}</span>
          <div class="todo-buttons">
            <button class="todo-btn done">Done</button>
            <button class="todo-btn remove">Remove</button>
          </div>
    `
    newLi.innerHTML = newLiInnerHtml;
    todoList.append(newLi);
    inputTodo.value = "";
})
todoList.addEventListener("click",(e)=>{
  
    if(e.target.classList.contains("done")){
        const liSpan = e.target.parentNode.previousElementSibling;
        liSpan.style.textDecoration = "Line-through"
    };
     if(e.target.classList.contains("remove")){
        const targetNode = e.target.parentNode.parentNode;
        targetNode.remove();
    };
})