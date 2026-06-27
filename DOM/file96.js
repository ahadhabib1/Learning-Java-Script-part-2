// add key press event 

// const body = document.body;
// body.addEventListener("keypress",(e)=>{
// console.log(e.key);
// })

// mouse over and mouse leave 
const btn = document.querySelector(".btn-headline");
// btn.addEventListener("mouseover",()=>{
// console.log("mose is over ");
// })
// btn.addEventListener("mouseleave",()=>{
// console.log("mose is leave ");
// })
btn.addEventListener("mouseover", () => {
btn.style.backgroundColor = "red"
})
btn.addEventListener("mouseleave", () => {
btn.style.backgroundColor = "yellow"
})