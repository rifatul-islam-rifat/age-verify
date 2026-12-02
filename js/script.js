const inputBox = document.querySelector("#input");
const button = document.querySelector("#btn");



// let hasID = true; 


button.addEventListener("click", ()=>{
    let age = inputBox.value;
    age = parseInt(age)
    if(age >= 18){
        alert("You can eligible for vote.");
    } else if(age < 18) {
        alert("you are children and not eligible for vote.");
    } else {
        alert("Please enter a valid age.");
    }
})