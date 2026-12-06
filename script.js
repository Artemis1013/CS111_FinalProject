const FILE_PATH = "./recipies.json";
const recipieList = document.getElementById("recipieList");
const materialNeeds = document.getElementById("materialList");
let recipieJSON = [];
let materials = [];


function addListElement(recipieInput){
    //console.log(recipieInput);

    const key = Object.keys(recipieInput)[0]; // get the value of the key for the given recipie

    const recipieData = recipieInput[key]; // grab data from the 
    //console.log(recipieData);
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
        materialStr += `${recipieData.cost[i][1]} ${recipieData.cost[i][0]}`;
        if(i < recipieData.cost.length - 1){
            materialStr += ", ";
        }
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

function recalculateMaterials() {
    const totals = new Map();

    for (const recipieItem of recipieJSON) {
        const key = Object.keys(recipieItem)[0];
        const { count, cost } = recipieItem[key];

        if (count > 0 && Array.isArray(cost)) {
            for (const [matName, matAmount] of cost) {
                const currentTotal = totals.get(matName) || 0;
                totals.set(matName, currentTotal + (count * matAmount));
            }
        }
    }

    materials = Array.from(totals.entries());
}

function updateMaterialList() {
    materialNeeds.innerHTML = "";

    if (materials.length === 0) {
        const emptyMsg = document.createElement("p");
        emptyMsg.className = "recipieP";
        emptyMsg.textContent = "No materials required.";
        materialNeeds.appendChild(emptyMsg);
        return;
    }

    for (const [matName, totalAmount] of materials) {
        const matLine = document.createElement("p");
        matLine.className = "recipieP";
        matLine.textContent = `${matName}: ${totalAmount}`;
        materialNeeds.appendChild(matLine);
    }
}

async function setJson(){
    recipieJSON = await fetch(FILE_PATH).then(response=>response.json());
    populateList();
}

function increment(recipieData, inputElement) {
    recipieData.count += 1;
    inputElement.value = recipieData.count;
    recalculateMaterials()
    updateMaterialList();
}

function decrement(recipieData, inputElement) {
    if (recipieData.count > 0) {
        recipieData.count -= 1;
        inputElement.value = recipieData.count;
        recalculateMaterials()
        updateMaterialList();
    }
}
