// clcik  event mutiple  function 
// multiple event object
const myButton = document.querySelectorAll(".My-button button");
// console.log(myButton)
for (let buttons of myButton){
    buttons.addEventListener("click",(event)=>{
        console.log(event.currentTarget)
    })
}