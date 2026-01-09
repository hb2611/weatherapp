import { useEffect, useState } from "react";
const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

function Weather() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [useGPS, setUseGPS] = useState(true);
  useEffect(() => {
    const root = document.getElementById("app-root");
    if (!root) return;

    root.className = `app-container ${getBackgroundClass()}`;
  }, [weather]);

  useEffect(() => {
    if (!useGPS) return;
    if (!navigator.geolocation) {
      setError("Geolocation not supported");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async ({ coords }) => {
        fetchWeatherByCoords(coords.latitude, coords.longitude);
      },
      () => {
        setError("Location permission denied");
      }
    );
  }, [useGPS]);

  const fetchWeatherByCoords = async (lat, lon) => {
    try {
      setLoading(true);
      setError("");

      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`
      );

      if (!res.ok) throw new Error("Failed to fetch GPS weather");

      const data = await res.json();
      setWeather(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const fetchWeatherByCity = async () => {
    if (!city.trim()) return;

    try {
      setUseGPS(false);
      setLoading(true);
      setError("");

      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city.trim()},IN&appid=${API_KEY}&units=metric`
      );

      if (!res.ok) throw new Error("City not found");

      const data = await res.json();
      setWeather(data);
      setCity("");
    } catch (err) {
      setWeather(null);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const resetToGPS = () => {
    setUseGPS(true);
    setWeather(null);
    setError("");
  };

  const getBackgroundClass = () => {
    if (!weather) return "default-bg";

    const temp = weather.main.temp;
    const condition = weather.weather[0].main.toLowerCase();

    if (condition.includes("rain")) return "rain-bg";
    if (condition.includes("cloud")) return "cloud-bg";
    if (condition.includes("thunder")) return "storm-bg";

    if (temp > 20) return "sunny-bg";
    if (temp < 18) return "winter-bg";

    return "windy-bg";
  };


 

  return (
    
    <div className="weather-card">
      <div className="search-box">
        <div className="input-wrapper">
          <input
            type="text"
            placeholder="Search city"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && fetchWeatherByCity()}
          />

          {city && (
            <span className="clear-btn" onClick={() => setCity("")}>
              ✕
            </span>
          )}
        </div>

        <button onClick={fetchWeatherByCity}>Search</button>
      </div>

      {!useGPS && (
        <button className="gps-btn" onClick={resetToGPS}>
          📍 Use Current Location
        </button>
      )}

      {loading && <p>Loading weather...</p>}
      {error && <p className="error">{error}</p>}

      {weather && (
        <div className="result">
          <h2>
            {weather.name}, {weather.sys.country}
          </h2>
          <p>🌡️ Temp: {Math.round(weather.main.temp)}°C</p>
          <p>☁️ Condition: {weather.weather[0].description}</p>
          <p>💧 Humidity: {weather.main.humidity}%</p>
          <p>🌬️ Wind: {(weather.wind.speed * 3.6).toFixed(1)} km/h</p>
        </div>
      )}
    </div>
  

  );


}

export default Weather;
