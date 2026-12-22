import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

const WeatherGuard = () => {
  const [city, setCity] = useState("");
  const [weatherData, setWeatherData] = useState(null);
  const apiKey = "a410fee8fe649dc2ff55ee690b72d2bc";

  const fetchWeather = async () => {
    if (!city) return;
    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
      );
      const data = await response.json();
      setWeatherData(data);
    } catch (error) {
      console.error("Error fetching weather data:", error);
    }
  };

  return (
    <div
      className="container-fluid text-center d-flex flex-column align-items-center justify-content-center vh-100"
      style={{
        backgroundColor: "#FFFFFF", 
        color: "#1e3c72", 
      }}
    >
      
      <nav className="navbar" style={{ backgroundColor: "#FFFFFF", width: "100%" }}>
        <h1 className="mx-auto display-5 fw-bold text-DANGER py-3">Weather Guard</h1>
      </nav>

      
      <div className="mt-4 w-50">
        <input
          type="text"
          className="form-control text-center fs-5 border-0 border-bottom rounded-0"
          placeholder="Enter City Name"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          style={{
            backgroundColor: "transparent",
            color: "#1e3c72",
            borderBottom: "2px solid #3e3e3e",
          }}
        />
        <button
          className="btn mt-3 px-4 py-2 w-100 fw-bold shadow-sm"
          style={{
            backgroundColor: "#3e3e3e",
            color: "#fff",
          }}
          onClick={fetchWeather}
        >
          Search Weather
        </button>
      </div>

      {weatherData && weatherData.main && (
        <div className="row mt-5 justify-content-center w-75">
          <div className="col-md-3 border p-4 m-2 bg-white text-dark rounded shadow-sm">
            <h4 className="fw-bold">Temperature</h4>
            <p className="fs-4">{weatherData.main.temp}°C</p>
          </div>
          <div className="col-md-3 border p-4 m-2 bg-white text-dark rounded shadow-sm">
            <h4 className="fw-bold">Humidity</h4>
            <p className="fs-4">{weatherData.main.humidity}%</p>
          </div>
          <div className="col-md-3 border p-4 m-2 bg-white text-dark rounded shadow-sm">
            <h4 className="fw-bold">Wind Speed</h4>
            <p className="fs-4">{weatherData.wind.speed} m/s</p>
          </div>
          <div className="col-md-3 border p-4 m-2 bg-white text-dark rounded shadow-sm">
            <h4 className="fw-bold">  Weather</h4>
            <p className="fs-4 text-capitalize">{weatherData.weather[0].description}</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default WeatherGuard;
