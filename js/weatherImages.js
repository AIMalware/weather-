
export function getWeatherImage(condition, description, temp) {

    if (condition === "Rain" || condition === "Drizzle") {
        return "images/rainy.png";
    }

    if (condition === "Thunderstorm") {
        return "images/thunderstorm.png";
    }

    if (condition === "Snow") {
        return "images/snowy.png";
    }

    if (
        condition === "Mist" ||
        condition === "Fog" ||
        condition === "Haze" ||
        condition === "Smoke"
    ) {
        return "images/cloudy.png";
    }

    if (temp >= 35) {
        return "images/hot.png";
    }

    if (condition === "Clear") {
        return "images/sunny.png";
    }

    if (condition === "Clouds") {
        if (
            description.includes("few") ||
            description.includes("scattered")
        ) {
            return "images/partly-cloudy.png";
        }

        return "images/cloudy.png";
    }

    return "images/partly-cloudy.png";
}
