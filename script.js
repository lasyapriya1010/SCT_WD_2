const display = document.getElementById("display");
const history = document.getElementById("history");

// Add value to display
function append(value){
    display.value += value;
}

// Clear everything
function clearDisplay(){
    display.value = "";
    history.innerText = "";
}

// Delete last character
function deleteLast(){
    display.value = display.value.slice(0, -1);
}

// Calculate result
function calculate(){

    try{

        let expression = display.value;

        // Save history
        history.innerText = expression + " =";

        // Convert percentage
        expression = expression.replace(/%/g,"/100");

        let result = eval(expression);

        // Handle invalid results
        if(result === Infinity || isNaN(result)){
            display.value = "Error";
            return;
        }

        display.value = result;

    }
    catch{

        display.value = "Error";

    }

}

// =======================
// Keyboard Support
// =======================

document.addEventListener("keydown",(e)=>{

    const key = e.key;

    if((key >= "0" && key <= "9") ||
       key=="+" ||
       key=="-" ||
       key=="*" ||
       key=="/" ||
       key=="." ||
       key=="%"){

        append(key);

    }

    else if(key==="Enter"){

        e.preventDefault();
        calculate();

    }

    else if(key==="Backspace"){

        deleteLast();

    }

    else if(key==="Escape"){

        clearDisplay();

    }

});