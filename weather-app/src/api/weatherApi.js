const BASE_URL = "https://api.open-meteo.com/v1/forecast";

// latitude and longitude are passed in, so any city can be requested.
// "signal" lets us cancel the request if the user switches city quickly.
export async function fetchWeather(latitude, longitude, signal) {
  const params = new URLSearchParams({
    latitude,
    longitude,
    current:
      "temperature_2m,relative_humidity_2m,apparent_temperature,wind_speed_10m,weather_code,is_day",
    daily: "weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max",
    timezone: "auto",
    forecast_days: 5,
  });

  const response = await fetch(`${BASE_URL}?${params}`, { signal });

  if (!response.ok) {
    throw new Error(`Weather request failed (status ${response.status})`);
  }

  return response.json();
}
