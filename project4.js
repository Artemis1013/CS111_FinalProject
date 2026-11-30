const FilePath = "./recipies.json";
const recipieDisplay = document.getElementById("recipieDisplay");

fetch(FilePath).then((response)=>response.json()).then((json)=>console.log(json));
