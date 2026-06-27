// get Element by using class name 
// const navItem = document.getElementsByClassName("nav-item");
// console.log(navItem[1]);

// const navItem = document.querySelectorAll(".nav-item");
// console.log(navItem[1]);

// applying a loop 
// const navItem = document.getElementsByTagName("a");
// console.log(navItem);

// for (let i =0; i<navItem.length; i++){
// console.log(navItem[i]);
// const navItems = navItem[i];
// navItems.style.backgroundColor = "green";
// navItems.style.color = "yellow";
// navItems.style.fontWeight = "bold";
// }

// For of loop
// const navItem = document.getElementsByTagName("a");
// console.log(navItem);
// for (let navItems of navItem){
//     navItems.style.backgroundColor = "green";
// navItems.style.color = "yellow";
// navItems.style.fontWeight = "bold";
// }


// for each method

let navItem = document.getElementsByTagName("a");
navItem = Array.from(navItem);
navItem.forEach((navItems)=> {
        navItems.style.backgroundColor = "green";
navItems.style.color = "yellow";
navItems.style.fontWeight = "bold";
});
