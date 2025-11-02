import React, { useState } from "react";

export default function Dashboard({ user }) {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const API_KEY = "2a74c1a5e2eae0698a8e8b97ce704162";

  const fetchWeather = async () => {
    if (!city) return;
    const res = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
    );
    const data = await res.json();
    if (data.cod === 200) {
      setWeather(data);
    } else {
      setWeather(null);
      alert("City not found!");
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h2>Welcome, {user.username} 👋</h2>
      <h3> 🌤️Weather Dashboard</h3>

      <div style={{ marginTop: "20px" }}>
        <input
          type="text"
          placeholder="Enter city name"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          style={{
            padding: "10px",
            width: "250px",
            borderRadius: "6px",
            border: "1px solid #ccc",
          }}
        />
        <button
          onClick={fetchWeather}
          style={{
            padding: "10px 20px",
            marginLeft: "10px",
            backgroundColor: "#2196f3",
            color: "white",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
          }}
        >
          Search
        </button>
      </div>

      {weather && (
        <div
          style={{
            marginTop: "30px",
            display: "inline-block",
            background: "#f9f9f9",
            padding: "20px",
            borderRadius: "10px",
            boxShadow: "0 0 10px rgba(0,0,0,0.1)",
            minWidth: "300px",
          }}
        >
          <h3>{weather.name}</h3>
          <p>🌡️ {weather.main.temp} °C</p>
          <p>💧 Humidity: {weather.main.humidity}%</p>
          <p>🌬️ Wind: {weather.wind.speed} m/s</p>
          <p>☁️ Condition: {weather.weather[0].description}</p>
        </div>
      )}
    </div>
  );
}
