
const celsiusInput = document.getElementById('celsius-input');
const convertidoBtn = document.getElementById('convertir-btn');
const resultadoFahrenheit = document.getElementById('resultado-fahrenheit');
const resultadoKelvin = document.getElementById('resultado-kelvin');

convertidoBtn.addEventListener('click', function() {
    const celsiusValueString = celsiusInput.value.trim();
    
    const celsius = parseFloat(celsiusValueString);

    if (celsiusValueString === '' || isNaN(celsius)) {
        alert("Error, por favor, ingrese una temperatura numérica válida.");
        

        celsiusInput.value = '';
        resultadoFahrenheit.textContent = 'Fahrenheit: -';
        resultadoKelvin.textContent = 'Kelvin: -';
        
        return;
    }

    const fahrenheit = (celsius * 9/5) + 32;  
    const kelvin = celsius + 273.15; 

    resultadoFahrenheit.textContent = `Fahrenheit: ${fahrenheit.toFixed(2)}°F`;
    resultadoKelvin.textContent = `Kelvin: ${kelvin.toFixed(2)}K`;

});
