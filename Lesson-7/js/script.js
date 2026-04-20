// DOM Elements
const cityText = document.getElementById("city");
const temperatureText = document.getElementById("temperature");
const windText = document.getElementById("wind");
const output = document.getElementById("output");

// City coordinates database
const cities = {
    Kuopio: { name: "Kuopio", lat: 62.8924, lon: 27.6770 },
    Helsinki: { name: "Helsinki", lat: 60.1699, lon: 24.9384 },
    London: { name: "London", lat: 51.5074, lon: -0.1278 },
    NewYork: { name: "New York", lat: 40.7128, lon: -74.0060 },
    Tokyo: { name: "Tokyo", lat: 35.6762, lon: 139.6503 },
    Sydney: { name: "Sydney", lat: -33.8688, lon: 151.2093 }
};

// Function to log messages to the output pre element
function log(message) {
    if (output.textContent === "Ready to fetch weather data...") {
        output.textContent = "";
    }
    output.textContent += message + "\n";
}

// Function to clear output
function clearOutput() {
    output.textContent = "";
}

// Function to clear weather display
function clearWeatherDisplay() {
    cityText.textContent = "-";
    temperatureText.textContent = "-";
    windText.textContent = "-";
}

// Function to update UI with loading state
function setLoadingState() {
    cityText.textContent = "Loading...";
    temperatureText.textContent = "Loading...";
    windText.textContent = "Loading...";
    log("⏳ Fetching weather data...");
}

// Main function to load weather data using async/await
async function loadWeatherByCity(cityName, latitude, longitude) {
    clearOutput();
    clearWeatherDisplay();
    setLoadingState();

    try {
        // Construct the API URL with the provided coordinates
        // Using Open-Meteo API which provides current temperature and wind speed
        const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,wind_speed_10m&timezone=auto`;
        
        log(`🌐 Fetching weather data for ${cityName}...`);
        log(`📍 Coordinates: ${latitude}°, ${longitude}°`);
        log(`🔗 API URL: ${url}`);
        
        // Make the API request using fetch with await
        const response = await fetch(url);
        
        // Check if the response is successful
        if (!response.ok) {
            throw new Error(`HTTP Error! Status: ${response.status} - ${response.statusText}`);
        }
        
        log(`✅ API request successful (Status: ${response.status})`);
        
        // Parse the JSON response
        const data = await response.json();
        log(`📦 Data received successfully`);
        
        // Extract temperature and wind speed from the response
        const temperature = data.current.temperature_2m;
        const wind = data.current.wind_speed_10m;
        const temperatureUnit = data.current_units.temperature_2m;
        const windUnit = data.current_units.wind_speed_10m;
        
        // Update the DOM with the fetched weather data
        cityText.textContent = cityName;
        temperatureText.textContent = `${temperature} ${temperatureUnit}`;
        windText.textContent = `${wind} ${windUnit}`;
        
        // Log the retrieved data
        log("━━━━━━━━━━━━━━━━━━━━━━");
        log(`🌍 City: ${cityName}`);
        log(`🌡️ Temperature: ${temperature} ${temperatureUnit}`);
        log(`💨 Wind Speed: ${wind} ${windUnit}`);
        log(`⏰ Time: ${new Date().toLocaleTimeString()}`);
        log("━━━━━━━━━━━━━━━━━━━━━━");
        log("✅ Weather data loaded successfully!");
        
    } catch (error) {
        // Handle any errors that occur during the fetch process
        log("━━━━━━━━━━━━━━━━━━━━━━");
        log(`❌ ERROR: ${error.message}`);
        log("━━━━━━━━━━━━━━━━━━━━━━");
        log("💡 Possible issues:");
        log("   • Network connection problem");
        log("   • API service is down");
        log("   • Invalid coordinates");
        log("━━━━━━━━━━━━━━━━━━━━━━");
        
        // Clear weather display on error
        clearWeatherDisplay();
        cityText.textContent = "Error";
        temperatureText.textContent = "Failed to load";
        windText.textContent = "Check log for details";
    }
}

// Event listeners for city buttons
document.getElementById("btnKuopio").onclick = function () {
    loadWeatherByCity(cities.Kuopio.name, cities.Kuopio.lat, cities.Kuopio.lon);
};

document.getElementById("btnHelsinki").onclick = function () {
    loadWeatherByCity(cities.Helsinki.name, cities.Helsinki.lat, cities.Helsinki.lon);
};

document.getElementById("btnLondon").onclick = function () {
    loadWeatherByCity(cities.London.name, cities.London.lat, cities.London.lon);
};

document.getElementById("btnNewYork").onclick = function () {
    loadWeatherByCity(cities.NewYork.name, cities.NewYork.lat, cities.NewYork.lon);
};

document.getElementById("btnTokyo").onclick = function () {
    loadWeatherByCity(cities.Tokyo.name, cities.Tokyo.lat, cities.Tokyo.lon);
};

document.getElementById("btnSydney").onclick = function () {
    loadWeatherByCity(cities.Sydney.name, cities.Sydney.lat, cities.Sydney.lon);
};

// Optional: Add keyboard shortcut (Ctrl+W to refresh current city)
document.addEventListener('keydown', function(event) {
    if (event.ctrlKey && event.key === 'w') {
        event.preventDefault();
        const currentCity = cityText.textContent;
        if (currentCity !== "-" && currentCity !== "Loading..." && currentCity !== "Error") {
            const city = Object.values(cities).find(c => c.name === currentCity);
            if (city) {
                loadWeatherByCity(city.name, city.lat, city.lon);
                log("🔄 Manual refresh triggered (Ctrl+W)");
            }
        }
    }
});

// Initial log message
log("🌤️ Weather App Ready!");
log("💡 Click on any city button to fetch current weather data");
log("💡 Press Ctrl+W to refresh the current city's weather");
log("━━━━━━━━━━━━━━━━━━━━━━");