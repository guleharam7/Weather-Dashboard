interface City {
    name: string;
    lat: number;
    lon: number;
}

const cities: City[] = [
    { name: "Karachi", lat: 24.86, lon: 67.01 },
    { name: "Lahore", lat: 31.55, lon: 74.34 },
    { name: "Islamabad", lat: 33.69, lon: 73.06 }
];

function getWeatherCondition(code: number): string {
    if (code === 0) return "Sunny";
    else if (code <= 3) return "Cloudy";
    else return "Rainy";
}

async function loadWeather(): Promise<void> {
    const list = document.getElementById("weatherList");
    const errorMsg = document.getElementById("errorMsg");

    if (!list || !errorMsg) return;

    list.innerHTML = "";
    errorMsg.innerHTML = "";

    try {
        for (const city of cities) {
            const response = await fetch(
                `https://api.open-meteo.com/v1/forecast?latitude=${city.lat}&longitude=${city.lon}&current_weather=true`
            );

            if (!response.ok) throw new Error("API error");

            const data = await response.json();
            const weather = data.current_weather;

            const li = document.createElement("li");
            li.innerHTML = `
                <strong>${city.name}</strong> - 
                Temp: ${weather.temperature}°C - 
                Condition: ${getWeatherCondition(weather.weathercode)}
            `;

            list.appendChild(li);
        }
    } catch (error) {
        errorMsg.innerText = "Unable to load weather data";
    }
}

document.addEventListener("DOMContentLoaded", loadWeather);