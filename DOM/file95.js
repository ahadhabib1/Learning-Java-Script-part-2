const btn = document.querySelectorAll(".My-button button");

btn.forEach((butto=>{
    butto.addEventListener("click",(e)=>{
        e.target.style.backgroundColor="yellow";
        e.target.style.color="green";
    })
}))














// btn.addEventListener("click",(event)=>{
//     // const ans1 = btn.style.color = "Grey"
//    const ans = btn.style.backgroundColor = "yellow"
//    console.log(ans);
// })