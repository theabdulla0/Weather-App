const API_KEY = "27550e33f221b90310e17e0905aff4fa";
let city = localStorage.getItem("city");
let unit = localStorage.getItem("unit") || "metric";

window.onload = function () {
  if (!city) {
    alert("No city selected");
    window.location.href = "index.html";
    return;
  }

  if (unit === "imperial") {
    document.getElementById("fahrenheitBtn2").classList.add("active");
    document.getElementById("celsiusBtn2").classList.remove("active");
  }

  getForecast();
};

function getForecast() {
  fetch(
    `https://api.openweathermap.org/data/2.5/forecast?q=${city}&units=${unit}&appid=${API_KEY}`
  )
    .then((response) => response.json())
    .then((data) => {
      showForecast(data);
    });
}

function showForecast(data) {
  document.getElementById("cityName").innerHTML =
    `${data.city.name}, ${data.city.country}`;

  let forecastHTML = "";
  let tempUnit = unit === "metric" ? "°C" : "°F";

  let dailyData = {};

  data.list.forEach((item) => {
    let date = new Date(item.dt * 1000);
    let day = date.toLocaleDateString("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
    });

    if (!dailyData[day]) {
      dailyData[day] = {
        temps: [],
        icon: item.weather[0].icon,
        description: item.weather[0].description,
      };
    }

    dailyData[day].temps.push(item.main.temp);
  });

  let count = 0;
  for (let day in dailyData) {
    if (count >= 5) break;

    let maxTemp = Math.max(...dailyData[day].temps);
    let minTemp = Math.min(...dailyData[day].temps);

    forecastHTML += `
            <div class="forecast-card">
                <div class="forecast-date">${day}</div>
                <img src="https://openweathermap.org/img/wn/${dailyData[day].icon}@2x.png">
                <div class="forecast-temp">
                    <span class="temp-max">${Math.round(maxTemp)}${tempUnit}</span>
                    <span class="temp-min">${Math.round(minTemp)}${tempUnit}</span>
                </div>
                <p>${dailyData[day].description}</p>
            </div>
        `;

    count++;
  }

  document.getElementById("forecastCards").innerHTML = forecastHTML;
}

function changeUnitF(newUnit) {
  if (newUnit === "C") {
    unit = "metric";
    document.getElementById("celsiusBtn2").classList.add("active");
    document.getElementById("fahrenheitBtn2").classList.remove("active");
  } else {
    unit = "imperial";
    document.getElementById("fahrenheitBtn2").classList.add("active");
    document.getElementById("celsiusBtn2").classList.remove("active");
  }
  localStorage.setItem("unit", unit);
  getForecast();
}

function goBack() {
  window.location.href = "index.html";
}
