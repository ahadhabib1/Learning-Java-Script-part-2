// this keyword 
const btn  = document.querySelector(".btn");
btn.addEventListener("click",()=>{
console.log("click me")
console.log(this)
})