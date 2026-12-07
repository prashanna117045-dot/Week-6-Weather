import { useSettings } from "../context/SettingsContext";
import { describeWeather } from "../utils/weatherCodes";
import { formatTemp } from "../utils/temperature";

function WeatherCard({ city, current }) {
  const { unit } = useSettings();
  const { label, icon } = describeWeather(current.weather_code, current.is_day);

  return (
    <section className="card">
      <h2>{city}</h2>
      <div className="big-icon" aria-hidden="true">{icon}</div>
      <p className="temp">{formatTemp(current.temperature_2m, unit)}</p>
      <p className="condition">{label}</p>

      <div className="stats">
        <div>
          <span>Feels like</span>
          <strong>{formatTemp(current.apparent_temperature, unit)}</strong>
        </div>
        <div>
          <span>Humidity</span>
          <strong>{current.relative_humidity_2m}%</strong>
        </div>
        <div>
          <span>Wind</span>
          <strong>{current.wind_speed_10m} km/h</strong>
        </div>
      </div>
    </section>
  );
}

export default WeatherCard;
