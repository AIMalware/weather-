
import { getWeatherImage } from "./weatherImages.js";

export function updateWeatherUI(data) {

    // Location
    document.getElementById("cityName").textContent =
        `${data.name}, ${data.sys.country}`;

    // Last Updated
    document.getElementById("lastUpdated").textContent =
        "Last updated: " + new Date().toLocaleString();

    // Temperature
    document.getElementById("temperature").textContent =
        `${Math.round(data.main.temp)}°C`;

    // Weather Condition
    const condition = data.weather[0].main;
    const description = data.weather[0].description;

    document.getElementById("weatherCondition").textContent =
        description.charAt(0).toUpperCase() +
        description.slice(1);

    // Weather Image
    const imagePath = getWeatherImage(
        condition,
        description,
        data.main.temp
    );

    const weatherIcon = document.getElementById("weatherIcon");

    weatherIcon.src = imagePath;
    weatherIcon.alt = description;

    // Humidity
    document.getElementById("humidityValue").textContent =
        `${data.main.humidity}%`;

    // Wind Speed: m/s to km/h
    const windSpeed = data.wind.speed * 3.6;

    document.getElementById("windValue").textContent =
        `${Math.round(windSpeed)} km/h`;
}
