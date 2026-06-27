// eents behind the scenes 
const myButton = document.querySelectorAll(".My-button button");
console.log("Start the code");
myButton.forEach((button=>{

let num = 0;
for (let i=0; i<=100000000000; i++){
    i += num;
}

    button.addEventListener("click",(event)=>{
        console.log(event.currentTarget.textContent);
    })
}))
let var2 = 0;
for (let i = 0; i<=1000000000000000; i++){
    i += var2;
}
console.log("The end");