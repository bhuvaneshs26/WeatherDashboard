import React, { useState } from "react";
import "./App.css";

import BlobCursor from "./BlobCursor";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");

  const API_KEY = "a2e90c0ffc7be4e68d5e5f7f98ba2fae";

  const getWeather = async () => {
    if (city.trim() === "") {
      setError("Please enter a city name");
      setWeather(null);
      return;
    }

    try {
      setError("");

      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );

      if (!response.ok) {
        throw new Error("City not found");
      }

      const data = await response.json();

     setWeather({
  city: data.name,
  country: data.sys.country,
  temperature: data.main.temp,
  humidity: data.main.humidity,
  wind: data.wind.speed,
  description: data.weather[0].description,
  icon: data.weather[0].icon,
});
    } catch (err) {
      setError(err.message);
      setWeather(null);
    }
  };

  return (
  <>
    <BlobCursor />

    <div className="container">
      <div className="weather-box">
       <h1 className="title">
  ☁️ Weather Dashboard
</h1>

        <div className="search-box">
          <input
            type="text"
            placeholder="Enter city name"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                getWeather();
              }
            }}
          />

          <button onClick={getWeather}>Search</button>
        </div>

        {error && <p className="error">{error}</p>}

        {weather && (
          <div className="weather-card">
            <h2>
              {weather.city}, {weather.country}
            </h2>

          <p>🌡 Temperature: {weather.temperature} °C</p>
<p>💧 Humidity: {weather.humidity}%</p>
<p>💨 Wind Speed: {weather.wind} m/s</p>
<img
  src={`https://openweathermap.org/img/wn/${weather.icon}@2x.png`}
  alt="weather icon"
/>

<p>Condition: {weather.description}</p>
          </div>
        )}
      </div>
    </div>
  </>
);
}

export default App;