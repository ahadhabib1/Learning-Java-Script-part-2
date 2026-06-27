// event capture 
const grandParent = document.querySelector(".grandparent");
const Parent = document.querySelector(".parent")
const child = document.querySelector(".child")


grandParent.addEventListener("click", ()=>{
    console.log("I capture granparent ")
},true)
Parent.addEventListener("click", ()=>{
    console.log("I capture the parent")
},true)
child.addEventListener("click", ()=>{
    console.log("I capture child")
},true)


// event bubbling 
grandParent.addEventListener("click", ()=>{
    console.log("I am grand parent")
})
Parent.addEventListener("click", ()=>{
    console.log("I am parent")
})
child.addEventListener("click", ()=>{
    console.log("I am child")
})