const FILE_PATH = "./recipies.json";
const recipieList = document.getElementById("recipieList");
let recipieJSON = [];


function addListElement(recipie){
    console.log(recipie);
    const listItem = document.createElement('li');
    const newDiv = document.createElement('div');
    const btn1 = document.createElement('button');
    const btn2 = document.createElement('button');
    const txt = document.createElement('p');
    
    newDiv.className = 'recipieCard';
    btn1.className = 'incDecButton';
    btn2.className = 'incDecButton';
    txt.className = 'recipieP';
    listItem.className = 'scrollableRecipies';

    txt.textContent = recipie.name;
    btn1.textContent = '+';
    btn2.textContent = '-';
    
    newDiv.appendChild(btn1);
    newDiv.appendChild(btn2);
    newDiv.appendChild(txt);
    listItem.append(newDiv);
    recipieList.appendChild(listItem);
}

function populateList(){
    recipieJSON.forEach(addListElement);
}

async function setJson(){
    recipieJSON = await fetch(FILE_PATH).then(response=>response.json());
    console.log(recipieJSON);
    populateList();
}