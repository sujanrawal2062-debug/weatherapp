import axios from "axios";
import { useEffect, useState } from "react";

const cities = ["Kathmandu", "Pokhara", "Biratnagar", "Hetauda", "Janakpur"];

function Home() {
  const [weather, setWeather] = useState(null);
  const [city, setCity] = useState("Kathmandu");
  const [unit, setUnit] = useState(
    () => localStorage.getItem("weather-unit") || "metric",
  );
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchWeather() {
      setLoading(true);
      setError("");

      const apiKey = import.meta.env.VITE_OPENWEATHER_API_KEY;
      if (!apiKey) {
        setError("Add your OpenWeather API key to the .env file.");
        setLoading(false);
        return;
      }

      try {
        const response = await axios.get(
          "https://api.openweathermap.org/data/2.5/weather",
          {
            params: { q: city, appid: apiKey, units: unit },
            signal: controller.signal,
          },
        );
        setWeather(response.data);
      } catch (requestError) {
        if (axios.isCancel(requestError)) return;
        setError(
          requestError.response?.status === 404
            ? "No weather found for this city."
            : "Weather is temporarily unavailable.",
        );
        setWeather(null);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    fetchWeather();
    return () => controller.abort();
  }, [city, unit]);

  function setTemperatureUnit(nextUnit) {
    setUnit(nextUnit);
    localStorage.setItem("weather-unit", nextUnit);
  }

  const unitSymbol = unit === "metric" ? "C" : "F";
  const windSymbol = unit === "metric" ? "m/s" : "mph";
  const temperature = weather?.main?.temp;
  const icon = weather?.weather?.[0]?.icon;
  const condition = weather?.weather?.[0]?.description;
  const nepalTime = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Kathmandu",
    hour: "numeric",
    minute: "2-digit",
    second: "2-digit",
  }).format(now);
  const nepalDate = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Kathmandu",
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(now);

  return (
    <main className="weather-page">
      <section className="weather-card" aria-live="polite">
        <header className="weather-header">
          <h1>Weather App</h1>
          <label className="city-control" htmlFor="city-select">
            <span className="sr-only">Choose a city</span>
          <select
            id="city-select"
            value={city}
            onChange={(event) => setCity(event.target.value)}
          >
            {cities.map((cityName) => (
              <option key={cityName} value={cityName}>
                {cityName}
              </option>
            ))}
          </select>
          </label>
        </header>

        <div className="nepal-time-bar">
          <div><strong>Nepal time</strong><b>{nepalTime}</b></div>
          <time>{nepalDate}</time>
        </div>

        <fieldset className="unit-picker">
          <legend className="sr-only">Temperature unit</legend>
          <button
            type="button"
            className={unit === "metric" ? "active" : ""}
            onClick={() => setTemperatureUnit("metric")}
          >
            Celsius
          </button>
          <label className="unit-switch">
            <input
              type="checkbox"
              checked={unit === "imperial"}
              onChange={(event) =>
                setTemperatureUnit(event.target.checked ? "imperial" : "metric")
              }
              aria-label="Use Fahrenheit"
            />
            <span aria-hidden="true" />
          </label>
          <button
            type="button"
            className={unit === "imperial" ? "active" : ""}
            onClick={() => setTemperatureUnit("imperial")}
          >
            Fahrenheit
          </button>
        </fieldset>

        {loading && (
          <div className="status" role="status">
            <span className="spinner" aria-hidden="true" />
            Reading the sky…
          </div>
        )}

        {!loading && error && (
          <div className="status error" role="alert">
            {error}
          </div>
        )}

        {!loading && !error && weather && (
          <div className="weather-content">
            <div className="current-weather">
              {icon && (
                <div className="weather-icon-wrap">
                  <img
                    src={`https://openweathermap.org/img/wn/${icon}@4x.png`}
                    alt={condition || "Weather"}
                  />
                </div>
              )}
              <div className="location-block">
                <h2>{weather.name || city}</h2>
                <p className="description">{condition}</p>
              </div>
              <p className="temperature">
                {Math.round(temperature)}
                <sup>°{unitSymbol}</sup>
              </p>
            </div>

            <dl className="weather-details">
              <div>
                <dt>Feels like</dt>
                <dd>{Math.round(weather.main?.feels_like)}°</dd>
              </div>
              <div>
                <dt>Humidity</dt>
                <dd>{weather.main?.humidity}%</dd>
              </div>
              <div>
                <dt>Wind</dt>
                <dd>{Math.round(weather.wind?.speed ?? 0)} <small>{windSymbol}</small></dd>
              </div>
              <div>
                <dt>Position</dt>
                <dd>{weather.coord?.lat?.toFixed(1)}, {weather.coord?.lon?.toFixed(1)}</dd>
              </div>
            </dl>
          </div>
        )}
      </section>
    </main>
  );
}

export default Home;
