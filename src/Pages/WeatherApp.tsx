import "bootstrap-icons/font/bootstrap-icons.css";
import { useEffect, useState } from "react";
import {
  getWeatherData,
  getWeatherByCoords,
} from "../services/api-client";

interface Weather {
  countryName: string;
  cityName: string;
  temp: string;
  humidity: number;
  speed: number;
  description: string;
  icon: string;
}

const WeatherApp = () => {
  const [searchVal, setSearchVal] = useState<string>("Delhi");
  const [weather, setWeather] = useState<Weather | null>(null);
  const [error, setError] = useState<string>("");

  // 🌦 Weather by city
  const WeatherInfo = async () => {
    try {
      setError("");
      const data = await getWeatherData(searchVal);

      setWeather({
        countryName: data.sys.country,
        cityName: data.name,
        temp: `${Math.floor(data.main.temp)}°C`,
        humidity: data.main.humidity,
        speed: data.wind.speed,
        description: data.weather[0].description,
        icon: data.weather[0].icon,
      });
    } catch {
      setError("City not found");
      setWeather(null);
    }
  };

  // 📍 Get current location
  const getCurrentLocation = () => {
    if (!navigator.geolocation) {
      setError("Geolocation not supported");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          setError("");
          const { latitude, longitude } = position.coords;
          const data = await getWeatherByCoords(latitude, longitude);

          setWeather({
            countryName: data.sys.country,
            cityName: data.name,
            temp: `${Math.floor(data.main.temp)}°C`,
            humidity: data.main.humidity,
            speed: data.wind.speed,
            description: data.weather[0].description,
            icon: data.weather[0].icon,
          });
        } catch {
          setError("Unable to fetch location weather");
        }
      },
      () => setError("Location permission denied")
    );
  };

  useEffect(() => {
    WeatherInfo();
  }, []);

  // 🌤 Icon mapper
  const getWeatherIcon = (iconCode?: string) => {
    if (!iconCode) return <i className="bi bi-cloud-fill"></i>;
    if (iconCode === "01d") return <i className="bi bi-brightness-high-fill"></i>;
    if (iconCode === "01n") return <i className="bi bi-moon-fill"></i>;
    if (iconCode === "02d") return <i className="bi bi-cloud-sun-fill"></i>;
    if (iconCode === "02n") return <i className="bi bi-cloud-moon-fill"></i>;
    if (iconCode.startsWith("03") || iconCode.startsWith("04"))
      return <i className="bi bi-cloud-fill"></i>;
    if (iconCode.startsWith("09") || iconCode.startsWith("10"))
      return <i className="bi bi-cloud-rain-fill"></i>;
    if (iconCode.startsWith("11"))
      return <i className="bi bi-cloud-lightning-rain-fill"></i>;
    if (iconCode.startsWith("13"))
      return <i className="bi bi-snow"></i>;
    if (iconCode.startsWith("50"))
      return <i className="bi bi-cloud-fog-fill"></i>;
    return <i className="bi bi-cloud-fill"></i>;
  };

  return (
    <div className="weather-wrapper d-flex justify-content-center align-items-center">
      <div className="weather-card text-center p-4">

        <h2 className="mb-4 text-white fw-bold">
          <i className="bi bi-cloud-sun-fill me-2"></i>
          Weather App
        </h2>

        {/* Search */}
        <div className="input-group mb-3">
          <input
            type="text"
            className="form-control"
            placeholder="Enter city name"
            value={searchVal}
            onChange={(e) => setSearchVal(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && WeatherInfo()}
          />
          <button className="btn btn-warning" onClick={WeatherInfo}>
            <i className="bi bi-search"></i>
          </button>
        </div>

        {/* Current location */}
        <button
          className="btn btn-info mb-3 text-white"
          onClick={getCurrentLocation}
        >
          <i className="bi bi-geo-alt-fill me-1"></i>
          Use Current Location
        </button>

        {error && <p className="text-danger">{error}</p>}

        {weather && (
          <>
            <div className="weather-icon fs-1 text-warning mb-2">
              {getWeatherIcon(weather.icon)}
            </div>

            <h1 className="temperature">{weather.temp}</h1>
            <p className="city">
              {weather.cityName}, {weather.countryName}
            </p>
            <p className="description text-capitalize">
              {weather.description}
            </p>

            <div className="row mt-4 text-white">
              <div className="col">
                <i className="bi bi-droplet-half fs-4"></i>
                <p>{weather.humidity}%</p>
              </div>
              <div className="col">
                <i className="bi bi-wind fs-4"></i>
                <p>{weather.speed} km/h</p>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default WeatherApp;
