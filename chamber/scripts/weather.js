// Current weather and 3-day forecast for Arequipa (OpenWeatherMap API)

// OpenWeatherMap API key
const apiKey = "e2882db7fb921c593fae8e79808177a2";
const lat = -16.40;
const lon = -71.54;

const currentUrl = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${apiKey}`;
const forecastUrl = `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&units=metric&appid=${apiKey}`;

const currentWeather = document.querySelector("#current-weather");
const forecastList = document.querySelector("#forecast");

/* Shared fetch helper for both API calls */
async function getWeatherData(url) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`HTTP error: ${response.status}`);
  }
  return response.json();
}

/* Current weather */
async function loadCurrentWeather() {
  try {
    const data = await getWeatherData(currentUrl);
    displayCurrentWeather(data);
  } catch (error) {
    currentWeather.innerHTML = "<p>Weather data is not available right now.</p>";
    console.error(error);
  }
}

function displayCurrentWeather(data) {
  const icon = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
  const description = data.weather[0].description;

  currentWeather.innerHTML = `
    <img src="${icon}" alt="${description}" width="100" height="100">
    <div>
      <p class="temperature">${Math.round(data.main.temp)}&deg;C</p>
      <p class="description">${description}</p>
      <p>High: ${Math.round(data.main.temp_max)}&deg;C &middot; Low: ${Math.round(data.main.temp_min)}&deg;C</p>
      <p>Humidity: ${data.main.humidity}%</p>
    </div>
  `;
}

/* 3-day forecast: the API returns data every 3 hours,
   so we keep one reading per day (18:00 UTC = 1:00 p.m. in Arequipa) */
async function loadForecast() {
  try {
    const data = await getWeatherData(forecastUrl);
    const days = data.list.filter((item) => item.dt_txt.includes("18:00:00")).slice(0, 3);
    displayForecast(days);
  } catch (error) {
    forecastList.innerHTML = "<li>Forecast data is not available right now.</li>";
    console.error(error);
  }
}

function displayForecast(days) {
  forecastList.innerHTML = "";
  days.forEach((day) => {
    const dayName = new Date(day.dt * 1000).toLocaleDateString("en-US", {
      weekday: "long",
      timeZone: "America/Lima"
    });
    const icon = `https://openweathermap.org/img/wn/${day.weather[0].icon}.png`;

    const item = document.createElement("li");
    item.innerHTML = `
      <span>${dayName}</span>
      <img src="${icon}" alt="${day.weather[0].description}" width="50" height="50">
      <strong>${Math.round(day.main.temp)}&deg;C</strong>
    `;
    forecastList.appendChild(item);
  });
}

loadCurrentWeather();
loadForecast();
