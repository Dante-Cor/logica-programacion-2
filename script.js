const celsiusInput = document.getElementById('celsius-input');
const convertidoBtn = document.getElementById('convertir-btn');

convertidoBtn.addEventListener('click', function() {
    const celsiusValueString = celsiusInput.value.trim(); 
    const celsius = parseFloat(celsiusValueString);

    if (celsiusValueString === '' || isNaN(celsius)) {
        console.log("Dato no válido. Por favor, ingrese un número."); 
        alert("Error, por favor, ingrese una temperatura numérica válida.");
        celsiusInput.value = '';
        return;
    }

    const fahrenheit = (celsius * 9/5) + 32;  
    const kelvin = celsius + 273.15; 

    
    console.log(`Temperatura en Celsius: ${celsius}°C`);
    console.log(`Temperatura en Fahrenheit: ${fahrenheit.toFixed(2)}°F`);
    console.log(`Temperatura en Kelvin: ${kelvin.toFixed(2)}K`);
    
});
