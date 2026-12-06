const FILE_PATH = "./recipies.json";
const recipieList = document.getElementById("recipieList");
const materialNeeds = document.getElementById("materialList");
let recipieJSON = [];
let materials = [];

// Adds all of the html elements for a recipie card
function addListElement(recipieInput){

    // get the value of the key for the given recipie
    const key = Object.keys(recipieInput)[0]; 

    const recipieData = recipieInput[key];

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

    txtTitle.textContent = key;
    txtRes.textContent = materialString(recipieData);
    input.value = recipieData.count; 
    
    btn1.textContent = '+';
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

// Return the materials as a formatted string
function materialString(recipieData){
    let materialStr = '';
    for(let i = 0; i < recipieData.cost.length; i++){
        materialStr += `${recipieData.cost[i][1]} ${recipieData.cost[i][0]}`;
        if(i < recipieData.cost.length - 1){
            materialStr += ", ";
        }
    }
    return materialStr;
}

// Calculate total materials required and store in materials array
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

// Fills the Required Resources HTML with the proper txt
function updateMaterialList() {
    materialNeeds.innerHTML = "";

    // If none are required set to "No materials required" and return early
    if (materials.length === 0) {
        const emptyMsg = document.createElement("p");
        emptyMsg.className = "recipieP";
        emptyMsg.textContent = "No materials required.";
        materialNeeds.appendChild(emptyMsg);
        return;
    }

    // Loop through required items and add a <p> for each with the right amount
    for (const [matName, totalAmount] of materials) {
        const matLine = document.createElement("p");
        matLine.className = "recipieP";
        matLine.textContent = `${matName}: ${totalAmount}`;
        materialNeeds.appendChild(matLine);
    }
}

// Fetch the json file from FILE_PATH and wait for it, when recieved put in recipieJSON
async function setJson(){
    // Await response from file
    recipieJSON = await fetch(FILE_PATH).then(response=>response.json());
    // Add each element in the json array put it in the recipieJSON
    recipieJSON.forEach(addListElement);
    // initial material list call
    updateMaterialList();
}

// Add 1 to the count of associated recipie
function increment(recipieData, inputElement) {
    recipieData.count += 1;
    inputElement.value = recipieData.count;
    recalculateMaterials()
    updateMaterialList();
}

// Subtract 1 from the count of associated recipie
function decrement(recipieData, inputElement) {
    if (recipieData.count > 0) {
        recipieData.count -= 1;
        inputElement.value = recipieData.count;
        recalculateMaterials()
        updateMaterialList();
    }
}
