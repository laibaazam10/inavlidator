import {toCelsius, toFahrenhiet} from "./temp.js";

const button = document.getElementById("buttonResult")

button.addEventListener("click", () => {
    let tempInput = document.getElementById("tempInput").value;
    let unit = document.getElementById("unitResult").value;
    let result = document.getElementById("result")

    let convertValue;
    if (unit === "celsius") {
        convertValue = toCelsius(parseFloat(tempInput))
        result.innerText = ` ${tempInput} °C is equal to ${convertValue.toFixed(2)}°F`
        
    } else {
        convertValue = toFahrenhiet(parseFloat(tempInput))
        result.innerText = ` ${tempInput} °F is equal to ${convertValue.toFixed(2)}°C`
        
        
    }
})