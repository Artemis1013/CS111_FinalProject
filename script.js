const FILE_PATH = "./recipies.json";
const recipieDisplay = document.getElementById("recipieDisplay");
let recipieJSON = [];


function addListElement(recipie){
    console.log(recipie);
}

function populateList(){
    recipieJSON.forEach(addListElement);
}

async function setJson(){
    recipieJSON = await fetch(FILE_PATH).then(response=>response.json());
    console.log(recipieJSON);
    populateList();
}