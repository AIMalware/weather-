
import { fetchWeather } from "./api.js";
import { updateWeatherUI } from "./weather.js";

const searchForm = document.getElementById("weatherSearchForm");
const cityInput = document.getElementById("cityInput");
const statusMessage = document.getElementById("statusMessage");

export async function searchWeather(city) {

    statusMessage.textContent = "Loading weather...";

    try {
        const data = await fetchWeather(city);

        updateWeatherUI(data);

        statusMessage.textContent = "";

    } catch (error) {
        statusMessage.textContent =
            error.message === "city not found"
                ? "City not found. Please try another city."
                : error.message;
    }
}

searchForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const city = cityInput.value.trim();

    if (city === "") {
        statusMessage.textContent = "Please enter a city name.";
        return;
    }

    searchWeather(city);
});
