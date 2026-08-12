function WeatherCard({ weather, city }) {
  return (
    <div className="weather-card">
      <h2>{city}</h2>

      <div className="temperature">
        🌡️ {weather.temperature} °C
      </div>

      <div className="weather-info">
        <p>💨 Wind Speed: {weather.windSpeed} km/h</p>

        <p>💧 Humidity: {weather.humidity}%</p>

        <p>🌧️ Precipitation: {weather.precipitation} mm</p>
      </div>
    </div>
  );
}

export default WeatherCard;