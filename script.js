const FILE_PATH = "./recipies.json";
const recipieList = document.getElementById("recipieList");
let recipieJSON = [];


function addListElement(recipieInput){
    console.log(recipieInput);

    const key = Object.keys(recipieInput)[0]; // get the value of the key for the given recipie

    const recipieData = recipieInput[key]; // grab data from the 
    console.log(recipieData);
    const listItem = document.createElement('li');
    const newDiv = document.createElement('div');
    const btn1 = document.createElement('button');
    const btn2 = document.createElement('button');
    const input = document.createElement('input');
    const txtTitle = document.createElement('p');
    const txtRes = document.createElement('p');
    
    newDiv.className = 'recipieCard';
    btn1.className = 'incDecButton';
    btn2.className = 'incDecButton';
    txtTitle.className = 'recipieTitle';
    txtRes.className = 'recipieP';
    input.className = 'counterField';
    listItem.className = 'scrollableRecipies';

    let materialStr = '';
    for(let i = 0; i < recipieData.cost.length; i++){
        materialStr += `${recipieData.cost[i][0]}: ${recipieData.cost[i][1]} `;
    }

    txtTitle.textContent = key;
    txtRes.textContent = materialStr;
    input.value = recipieData.count; // Set initial value to 0
    
    btn1.textContent = '+';
    // Pass both the recipe's data object and the input box to update the UI
    btn1.addEventListener("click", () => increment(recipieData, input));

    btn2.textContent = '-';
    btn2.addEventListener("click", () => decrement(recipieData, input));
    
    newDiv.appendChild(btn1);
    newDiv.appendChild(input);
    newDiv.appendChild(btn2);

    newDiv.appendChild(txtTitle);
    newDiv.appendChild(txtRes);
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

function increment(recipieData, inputElement) {
    recipieData.count += 1;
    inputElement.value = recipieData.count;
}

function decrement(recipieData, inputElement) {
    if (recipieData.count > 0) {
        recipieData.count -= 1;
        inputElement.value = recipieData.count;
    }
}
