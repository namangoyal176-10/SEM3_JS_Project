const API_KEY = "cc78f577884fde13d63d61e54989e331";  


async function getWeather() {
    const city = document.getElementById("cityInput").value.trim();

    if (!city) {
        showAlert("⚠️ Please enter a city name!");
        return;
    }

    fetchWeather(city, "result");
}

function showAlert(message) {
    const alertBox = document.createElement("div");
    alertBox.className = "alert-box";
    alertBox.innerText = message;

    document.body.appendChild(alertBox);

    setTimeout(() => {
        alertBox.remove();
    }, 2000);
}


async function fetchWeather(city, elementId) {
    try {
        const URL = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;

        const res = await fetch(URL);
        const data = await res.json();

        if (data.cod === "404") {
            document.getElementById(elementId).innerHTML = "<p>City not found.</p>";
            return;
        }

        document.getElementById(elementId).innerHTML = `
            <h3>${data.name}</h3>
            <p>🌡 Temperature: ${data.main.temp}°C</p>
            <p>🌥 Condition: ${data.weather[0].description}</p>
            <p>💨 Wind: ${data.wind.speed} m/s</p>
            <p>🌡 Humidity: ${data.main.humidity}%</p>
        `;
    } catch (error) {
        document.getElementById(elementId).innerHTML = "<p>Error fetching data.</p>";
    }
}