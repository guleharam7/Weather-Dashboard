const cities = [
    { name: "Karachi", lat: 24.86, lon: 67.01 },
    { name: "Lahore", lat: 31.55, lon: 74.34 },
    { name: "Islamabad", lat: 33.69, lon: 73.06 }
];

function getWeatherCondition(code) {
    if (code === 0) return "Sunny";
    else if (code <= 3) return "Cloudy";
    else return "Rainy";
}

function loadWeather() {
    const list = document.getElementById("weatherList");
    const errorMsg = document.getElementById("errorMsg");

    list.innerHTML = "";
    errorMsg.innerHTML = "";

    cities.forEach(city => {
        fetch(`https://api.open-meteo.com/v1/forecast?latitude=${city.lat}&longitude=${city.lon}&current_weather=true`)
            .then(response => response.json())
            .then(data => {
                const li = document.createElement("li");

                li.innerHTML = `
                    <strong>${city.name}</strong> - 
                    Temp: ${data.current_weather.temperature}°C - 
                    Condition: ${getWeatherCondition(data.current_weather.weathercode)}
                `;

                list.appendChild(li);
            })
            .catch(() => {
                errorMsg.innerText = "Unable to load weather data";
            });
    });
}

loadWeather();