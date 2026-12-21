// 1. Select DOM elements
const form = document.querySelector("#search-form");
const cityInput = document.querySelector("#city-input");
const searchBtn = document.querySelector("#search-btn");
const statusMsg = document.querySelector("#status-msg");
const weatherResult = document.querySelector("#weather-result");

const locationName = document.querySelector("#location-name");
const coordinates = document.querySelector("#coordinates");
const temperature = document.querySelector("#temperature");
const windSpeed = document.querySelector("#wind-speed");

// 2. UI helper functions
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

// 3. Step 1 API call: turn a city name into coordinates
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

// 4. Step 2 API call: fetch live weather using latitude & longitude
async function getWeather(lat, lon) {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,wind_speed_10m`;
  const res = await fetch(url);

  if (!res.ok) {
    throw new Error(`Weather error (${res.status})`);
  }

  return await res.json();
}

// 5. Render fetched data safely to the DOM
function renderWeather(place, weatherData) {
  const current = weatherData.current;
  const units = weatherData.current_units;

  const countryPart = place.country ? `, ${place.country}` : "";
  locationName.textContent = `${place.name}${countryPart}`;
  coordinates.textContent = `Lat: ${place.latitude.toFixed(2)}, Lon: ${place.longitude.toFixed(2)}`;
  temperature.textContent = `${current.temperature_2m} ${units.temperature_2m}`;
  windSpeed.textContent = `${current.wind_speed_10m} ${units.wind_speed_10m}`;

  weatherResult.classList.remove("hidden");
}

// 6. Wire the form submit event
form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const city = cityInput.value.trim();
  if (!city) return;

  weatherResult.classList.add("hidden");
  showStatus(`Searching weather for ${city}...`);
  setLoading(true);

  try {
    const place = await getCoordinates(city);
    const weatherData = await getWeather(place.latitude, place.longitude);

    hideStatus();
    renderWeather(place, weatherData);
  } catch (err) {
    showStatus(err.message || "Something went wrong. Please try again.", true);
  } finally {
    setLoading(false);
  }
});
