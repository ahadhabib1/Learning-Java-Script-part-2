// static list v live list

// static list 
// const listItem = document.querySelector(".todo-list");
// const newLi = document.createElement("Li");
// newLi.textContent = "Item 4";
// listItem.append(newLi);
// console.log(listItem)

// live list 
// const listItem = document.querySelector(".todo-list");
// const liveList = listItem.getElementsByTagName("Li")
// const newLi = document.createElement("Li");
// newLi.textContent = "Item 4";
// listItem.append(newLi);
// console.log(listItem);


// get dimension of the element 
const header = document.querySelector(".header");
const ans = header.getBoundingClientRect();
console.log(ans);