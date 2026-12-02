const inputBox = document.querySelector("#input");
const button = document.querySelector("#btn");


 
// let hasID = true; 


button.addEventListener("click", ()=>{
    let age = inputBox.value;
    if(age === ``){
        alert("Enter your valid age");
    } else if(Number(age) >= 18){
        alert("You are eligible to vote");
    } else if(Number(age) < 18 && Number(age) > 0){
        alert("You are child.You are not eligible to vote");
    } else {
        alert("Invalid :(");
    }

})