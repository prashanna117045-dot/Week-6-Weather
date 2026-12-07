import cities from "../data/cities";
import useWeather from "../hooks/useWeather";
import useLocalStorage from "../hooks/useLocalStorage";
import { useSettings } from "../context/SettingsContext";
import CitySelect from "../components/CitySelect";
import WeatherCard from "../components/WeatherCard";
import ForecastList from "../components/ForecastList";

function Home() {
  // The last chosen city is remembered too. Fall back if the saved one is invalid.
  const [savedCity, setCity] = useLocalStorage("city", "Kathmandu");
  const city = cities[savedCity] ? savedCity : "Kathmandu";

  const { unit, toggleUnit } = useSettings();

  // Dynamic coordinates come from the cities object.
  const { latitude, longitude } = cities[city];
  const { data, loading, error, refresh } = useWeather(latitude, longitude);

  return (
    <div className="page">
      <h1>Weather Dashboard</h1>

      <div className="controls">
        <CitySelect value={city} onChange={setCity} />
        <button onClick={toggleUnit}>Show °{unit === "C" ? "F" : "C"}</button>
        <button onClick={refresh} disabled={loading}>↻ Refresh</button>
      </div>

      <p className="muted">
        Coordinates: {latitude}, {longitude}
      </p>

      {loading && <p className="loading">Loading weather…</p>}

      {error && (
        <div className="error" role="alert">
          <p>{error}</p>
          <button onClick={refresh}>Try again</button>
        </div>
      )}

      {data && !error && (
        <div className={loading ? "faded" : ""}>
          <WeatherCard city={city} current={data.current} />
          <ForecastList daily={data.daily} />
        </div>
      )}
    </div>
  );
}

export default Home;
