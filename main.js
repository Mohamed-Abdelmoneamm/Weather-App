const form = document.querySelector(".search-box");
const input = form.querySelector("input");
const result = document.querySelector(".weather");
const statusMessage = document.querySelector('[role="status"]');
let request;

function condition(code) {
  if (code <= 1) return ["clear", "Clear or mainly clear"];
  if (code <= 3) return ["clouds", "Cloudy"];
  if ([45, 48].includes(code)) return ["mist", "Fog"];
  if (code >= 51 && code <= 57) return ["drizzle", "Drizzle"];
  if ((code >= 71 && code <= 77) || [85, 86].includes(code)) return ["snow", "Snow"];
  if (code >= 95) return ["rain", "Thunderstorms"];
  if (code >= 61 && code <= 82) return ["rain", "Rain"];
  return ["clouds", "Conditions unavailable"];
}

async function getJSON(endpoint, params, signal) {
  const url = new URL(endpoint);
  url.search = new URLSearchParams(params);
  const response = await fetch(url, { signal });
  if (!response.ok) throw new Error("Weather service unavailable");
  return response.json();
}

function renderWeather(place, current) {
  const { temperature_2m, relative_humidity_2m, wind_speed_10m, weather_code } = current;
  if (![temperature_2m, relative_humidity_2m, wind_speed_10m, weather_code].every(Number.isFinite)) {
    throw new Error("Incomplete weather report");
  }
  const [icon, description] = condition(weather_code);
  const image = result.querySelector(".weather-icon");
  image.src = `imgs/${icon}.png`;
  image.alt = description;
  result.querySelector(".city").textContent = [place.name, place.country_code].filter(Boolean).join(", ");
  result.querySelector(".temp").textContent = Math.round(temperature_2m) + "°C";
  result.querySelector(".humidity").textContent = relative_humidity_2m + "%";
  result.querySelector(".wind").textContent = Math.round(wind_speed_10m) + " km/h";
  result.hidden = false;
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  request?.abort();
  result.hidden = true;
  const name = input.value.trim();
  if (name.length < 2) {
    statusMessage.textContent = "Enter at least two letters of a city name.";
    input.focus();
    return;
  }

  const controller = new AbortController();
  request = controller;
  const { signal } = controller;
  const timeout = setTimeout(() => controller.abort("timeout"), 15000);
  statusMessage.textContent = "Looking up the weather…";
  try {
    const { results } = await getJSON(
      "https://geocoding-api.open-meteo.com/v1/search",
      { name, count: 1, language: "en" }, signal
    );
    if (signal.aborted) return;
    const place = results?.[0];
    if (!place) {
      statusMessage.textContent = "City not found. Check the spelling or add a country.";
      return;
    }

    const { current } = await getJSON("https://api.open-meteo.com/v1/forecast", {
      latitude: place.latitude,
      longitude: place.longitude,
      current: "temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code",
      temperature_unit: "celsius",
      wind_speed_unit: "kmh",
    }, signal);
    if (signal.aborted) return;
    renderWeather(place, current);
    statusMessage.textContent = "";
  } catch {
    if (!signal.aborted || signal.reason === "timeout") {
      statusMessage.textContent = "Weather is unavailable. Please try again.";
    }
  } finally {
    clearTimeout(timeout);
  }
});
