function validateInput(){

let inputField = document.getElementById("inputField");
let errorMessage = document.getElementById("errorMessage");

inputField.classList.add("shake");
errorMessage.style.visibility = "visible";

setTimeout(function(){
inputField.classList.remove("shake");
errorMessage.style.visibility = "hidden";
},500);

}
