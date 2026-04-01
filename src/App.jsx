import React, { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

function App() {
  // ✅ Default city
  const [city, setCity] = useState("Mumbai");
  const [weather, setWeather] = useState(null);

  // ✅ Your API Key
  const API_KEY = "cdf1d4352838f34978ea792adc2c22b2";

  // ✅ Fetch Weather
  const getWeather = async () => {
    try {
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${city},IN&appid=${API_KEY}&units=metric`;

      const res = await axios.get(url);
      setWeather(res.data);
    } catch (error) {
      alert("City not found!");
    }
  };

  // ✅ Auto load on start
  useEffect(() => {
    getWeather();
  }, []);

  return (
    <div className="app">
      <h1>🌤 Weather App</h1>

      <input
        type="text"
        value={city}
        placeholder="Enter city"
        onChange={(e) => setCity(e.target.value)}
      />

      <button onClick={getWeather}>Search</button>

      {weather && (
        <div className="card">
          <h2>{weather.name}</h2>
          <h3>{weather.main.temp} °C</h3>
          <p>{weather.weather[0].main}</p>
        </div>
      )}
    </div>
  );
}

export default App;