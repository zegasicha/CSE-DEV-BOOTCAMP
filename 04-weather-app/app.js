// 1. Select DOM elements
const form = document.querySelector("#search-form");
const cityInput = document.querySelector("#city-input");
const searchBtn = document.querySelector("#search-btn");
const quickCities = document.querySelector("#quick-cities");
const statusMsg = document.querySelector("#status-msg");
const weatherResult = document.querySelector("#weather-result");
const timePill = document.querySelector("#time-pill");

const locationName = document.querySelector("#location-name");
const coordinates = document.querySelector("#coordinates");
const conditionBadge = document.querySelector("#condition-badge");
const weatherIcon = document.querySelector("#weather-icon");
const temperature = document.querySelector("#temperature");
const feelsLike = document.querySelector("#feels-like");
const humidity = document.querySelector("#humidity");
const windSpeed = document.querySelector("#wind-speed");

// 2. Map Open-Meteo WMO weather codes to label, icon, and background theme
function describeWeather(code, isDay) {
  if (code === 0) {
    return {
      label: "Clear Sky",
      icon: isDay ? "☀️" : "🌙",
      theme: isDay ? "theme-clear-day" : "theme-clear-night",
    };
  }
  if ([1, 2, 3].includes(code)) {
    return {
      label: code === 3 ? "Overcast" : "Partly Cloudy",
      icon: isDay ? "⛅" : "☁️",
      theme: "theme-cloudy",
    };
  }
  if ([45, 48].includes(code)) {
    return { label: "Foggy", icon: "🌫️", theme: "theme-cloudy" };
  }
  if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82)) {
    return { label: "Rainy", icon: "🌧️", theme: "theme-rain" };
  }
  if ((code >= 71 && code <= 77) || (code >= 85 && code <= 86)) {
    return { label: "Snowy", icon: "❄️", theme: "theme-snow" };
  }
  if (code >= 95) {
    return { label: "Thunderstorm", icon: "⛈️", theme: "theme-storm" };
  }
  return {
    label: "Live Weather",
    icon: isDay ? "🌤️" : "🌙",
    theme: isDay ? "theme-clear-day" : "theme-clear-night",
  };
}

// 3. UI helper functions
function showStatus(message, isError = false) {
  statusMsg.textContent = message;
  statusMsg.classList.remove("hidden");
  statusMsg.classList.toggle("error", isError);
}

function hideStatus() {
  statusMsg.classList.add("hidden");
}

function setLoading(isLoading) {
  searchBtn.disabled = isLoading;
  searchBtn.textContent = isLoading ? "Loading..." : "Search";
}

function applyTheme(themeClass) {
  document.body.className = themeClass;
}

// 4. Step 1 API call: Geocoding (city -> lat/lon)
async function getCoordinates(city) {
  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`;
  const res = await fetch(url);

  if (!res.ok) {
    throw new Error(`Geocoding error (${res.status})`);
  }

  const data = await res.json();

  if (!data.results || data.results.length === 0) {
    throw new Error(`No city found matching "${city}".`);
  }

  return data.results[0];
}

// 5. Step 2 API call: Forecast (lat/lon -> live conditions)
async function getWeather(lat, lon) {
  const params = "temperature_2m,relative_humidity_2m,apparent_temperature,is_day,weather_code,wind_speed_10m";
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=${params}`;
  const res = await fetch(url);

  if (!res.ok) {
    throw new Error(`Weather error (${res.status})`);
  }

  return await res.json();
}

// 6. Render data + switch dynamic background
function renderWeather(place, weatherData) {
  const current = weatherData.current;
  const units = weatherData.current_units;
  const isDay = current.is_day === 1;
  const mood = describeWeather(current.weather_code, isDay);

  applyTheme(mood.theme);

  const countryPart = place.country ? `, ${place.country}` : "";
  locationName.textContent = `${place.name}${countryPart}`;
  coordinates.textContent = `Lat ${place.latitude.toFixed(2)} · Lon ${place.longitude.toFixed(2)}`;
  conditionBadge.textContent = mood.label;
  weatherIcon.textContent = mood.icon;
  temperature.textContent = `${Math.round(current.temperature_2m)}${units.temperature_2m}`;
  feelsLike.textContent = `${Math.round(current.apparent_temperature)}${units.apparent_temperature}`;
  humidity.textContent = `${current.relative_humidity_2m}${units.relative_humidity_2m}`;
  windSpeed.textContent = `${current.wind_speed_10m} ${units.wind_speed_10m}`;

  timePill.textContent = isDay ? "☀️ Daytime" : "🌙 Nighttime";
  timePill.classList.remove("hidden");
  weatherResult.classList.remove("hidden");
}

// 7. Reusable search flow (used by both the form and quick-city chips)
async function searchCity(city) {
  const trimmed = city.trim();
  if (!trimmed) return;

  weatherResult.classList.add("hidden");
  showStatus(`Fetching live weather for ${trimmed}...`);
  setLoading(true);

  try {
    const place = await getCoordinates(trimmed);
    const weatherData = await getWeather(place.latitude, place.longitude);

    hideStatus();
    renderWeather(place, weatherData);
  } catch (err) {
    applyTheme("theme-default");
    timePill.classList.add("hidden");
    showStatus(err.message || "Something went wrong. Please try again.", true);
  } finally {
    setLoading(false);
  }
}

// 8. Wire form submit & quick-city chip clicks (event delegation)
form.addEventListener("submit", (event) => {
  event.preventDefault();
  searchCity(cityInput.value);
});

quickCities.addEventListener("click", (event) => {
  const chip = event.target.closest(".chip");
  if (!chip) return;

  const city = chip.dataset.city;
  cityInput.value = city;
  searchCity(city);
});
