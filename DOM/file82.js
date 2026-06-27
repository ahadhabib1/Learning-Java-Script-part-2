// apply a loop on querySelectorAll


// let navItem = document.querySelectorAll("a");
// for (let i =0; i<navItem.length; i++){
// console.log(navItem[i]);
// const navItems = navItem[i];
// navItems.style.backgroundColor = "green";
// navItems.style.color = "yellow";
// navItems.style.fontWeight = "bold";
// }

// console.log(navItem);

let navItem = document.querySelectorAll("a");

// console.log(navItem);
// for (let navItems of navItem){
//     navItems.style.backgroundColor = "green";
// navItems.style.color = "yellow";
// navItems.style.fontWeight = "bold";
// }

navItem = Array.from(navItem);
navItem.forEach((navItems)=> {
        navItems.style.backgroundColor = "green";
navItems.style.color = "yellow";
navItems.style.fontWeight = "bold";
});
