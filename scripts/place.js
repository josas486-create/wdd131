// Static weather information
const temperature = 28;
const windSpeed = 12;

// Calculate wind chill using the Celsius formula
function calculateWindChill(temp, speed) {
    return 13.12 + (0.6215 * temp) - (11.37 * Math.pow(speed, 0.16)) + (0.3965 * temp * Math.pow(speed, 0.16));
}

// Display wind chill when conditions are suitable
if (temperature <= 10 && windSpeed > 4.8) {
    const windChill = calculateWindChill(temperature, windSpeed);
    document.querySelector("#windchill").textContent = `${windChill.toFixed(1)} °C`;
} else {
    document.querySelector("#windchill").textContent = "N/A";
}

// Display current year
document.querySelector("#currentyear").textContent = new Date().getFullYear();

// Display last modified date
document.querySelector("#lastModified").textContent = document.lastModified;

// Display static weather values
document.querySelector("#temperature").textContent = temperature;
document.querySelector("#wind-speed").textContent = windSpeed;