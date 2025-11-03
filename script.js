const API_KEY = "27550e33f221b90310e17e0905aff4fa";
let map;
let marker;
let currentCity = "";
let unit = "metric";

window.onload = function () {
  map = L.map("map").setView([20, 0], 2);
  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png").addTo(map);
  getMyLocation();
};

function getMyLocation() {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(function (position) {
      let lat = position.coords.latitude;
      let lon = position.coords.longitude;
      getWeatherByCoords(lat, lon);
    });
  }
}

function searchWeather() {
  let city = document.getElementById("cityInput").value;
  if (city === "") {
    alert("Please enter a city name");
    return;
  }
  getWeatherByCity(city);
}

function getWeatherByCity(city) {
  fetch(
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=${unit}&appid=${API_KEY}`
  )
    .then((response) => response.json())
    .then((data) => {
      if (data.cod === 200) {
        currentCity = data.name;
        showWeather(data);
        updateMap(data.coord.lat, data.coord.lon, data.name);
      } else {
        alert("City not found");
      }
    });
}

function getWeatherByCoords(lat, lon) {
  fetch(
    `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=${unit}&appid=${API_KEY}`
  )
    .then((response) => response.json())
    .then((data) => {
      currentCity = data.name;
      showWeather(data);
      updateMap(lat, lon, data.name);
    });
}

function showWeather(data) {
  let tempUnit = unit === "metric" ? "°C" : "°F";
  let windUnit = unit === "metric" ? "m/s" : "mph";

  let sunrise = new Date(data.sys.sunrise * 1000).toLocaleTimeString();
  let sunset = new Date(data.sys.sunset * 1000).toLocaleTimeString();

  let weatherHTML = `
        <h2>${data.name}, ${data.sys.country}</h2>
        <div class="weather-main">
            <div class="weather-icon">
                <img src="https://openweathermap.org/img/wn/${data.weather[0].icon}@4x.png">
                <p>${data.weather[0].description}</p>
            </div>
            <div class="temperature">
                ${Math.round(data.main.temp)}${tempUnit}
            </div>
        </div>
        
        <div class="weather-details">
            <div class="detail-box">
                <strong>Feels Like:</strong> ${Math.round(data.main.feels_like)}${tempUnit}
            </div>
            <div class="detail-box">
                <strong>Humidity:</strong> ${data.main.humidity}%
            </div>
            <div class="detail-box">
                <strong>Wind Speed:</strong> ${data.wind.speed} ${windUnit}
            </div>
            <div class="detail-box">
                <strong>Pressure:</strong> ${data.main.pressure} hPa
            </div>
        </div>
        
        <div class="sun-info">
            <div>
                <strong>Sunrise</strong><br>
                ${sunrise}
            </div>
            <div>
                <strong>Sunset</strong><br>
                ${sunset}
            </div>
        </div>
    `;

  document.getElementById("weatherInfo").innerHTML = weatherHTML;
  document.getElementById("weatherInfo").classList.add("show");
  document.getElementById("forecastBtn").style.display = "block";
  document.getElementById("cityInput").value = "";
}

function updateMap(lat, lon, cityName) {
  map.setView([lat, lon], 10);

  if (marker) {
    map.removeLayer(marker);
  }

  marker = L.marker([lat, lon]).addTo(map);
  marker.bindPopup(cityName).openPopup();
}

function changeToC() {
  unit = "metric";
  document.getElementById("celsiusBtn").classList.add("active");
  document.getElementById("fahrenheitBtn").classList.remove("active");
  if (currentCity) {
    getWeatherByCity(currentCity);
  }
}

function changeToF() {
  unit = "imperial";
  document.getElementById("fahrenheitBtn").classList.add("active");
  document.getElementById("celsiusBtn").classList.remove("active");
  if (currentCity) {
    getWeatherByCity(currentCity);
  }
}

function goToForecast() {
  if (currentCity) {
    localStorage.setItem("city", currentCity);
    localStorage.setItem("unit", unit);
    window.location.href = "forecast.html";
  }
}
