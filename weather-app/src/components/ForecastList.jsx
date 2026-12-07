import { useSettings } from "../context/SettingsContext";
import { describeWeather } from "../utils/weatherCodes";
import { formatTemp } from "../utils/temperature";

function ForecastList({ daily }) {
  const { unit } = useSettings();

  return (
    <section>
      <h3>5-Day Forecast</h3>
      <div className="forecast">
        {daily.time.map((date, i) => {
          const { icon, label } = describeWeather(daily.weather_code[i]);
          const day = new Date(`${date}T00:00:00`).toLocaleDateString(undefined, {
            weekday: "short",
          });

          return (
            <div className="forecast-day" key={date}>
              <strong>{i === 0 ? "Today" : day}</strong>
              <span className="forecast-icon" title={label}>{icon}</span>
              <span>{formatTemp(daily.temperature_2m_max[i], unit)}</span>
              <span className="muted">{formatTemp(daily.temperature_2m_min[i], unit)}</span>
              <span className="muted">💧 {daily.precipitation_probability_max[i] ?? 0}%</span>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default ForecastList;
