import { useState } from 'react';

export default function CurrentWeather() {
  const [city, setCity] = useState('');
  const [weatherData, setWeatherData] = useState(null);
  const [meteoData, setMeteoData] = useState(null);
  const [error, setError] = useState('');

  const handleSearch = async (e) => {
    e.preventDefault();
    setError('');
    setWeatherData(null);
    setMeteoData(null);

    if (city.trim() === '') {
      setError('Please enter a city name');
      return;
    }

    try {
      const apiKey1 = '9b8505bdc49bc9746c25796f9f06ef67';
      const url1 = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey1}`;

      const weatherResponse = await fetch(url1);
      const weatherJson = await weatherResponse.json();

      if (weatherJson.cod !== 200) {
        setError(weatherJson.message);
        return;
      }

      setWeatherData(weatherJson);

      const latitude = weatherJson.coord.lat;
      const longitude = weatherJson.coord.lon;
      const humidity = weatherJson.main.humidity;
      const url2 = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true&temperature_unit=fahrenheit&wind_speed_unit=mph&precipitation_unit=inch&timezone=America%2FNew_York&forecast_days=1`;

      const meteoResponse = await fetch(url2);
      const meteoJson = await meteoResponse.json();

      setMeteoData(meteoJson);
    } catch (error) {
      console.error('Error fetching weather data:', error);
      setError('Error fetching weather data.');
    }
  };

  return (
    <div>
      <h1>Current Weather Information</h1>
      <form onSubmit={handleSearch}>
        <input
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Enter city name"
        />
        <button type="submit">Search</button>
      </form>

      {error && <p style={{ color: 'red' }}>{error}</p>}

      {weatherData && meteoData && (
        <div>
          <h2>Current Weather for {city}</h2>
          <p>Temperature: {meteoData.current_weather.temperature}°F</p>
          <p>Weather Code: {meteoData.current_weather.weathercode}</p>
          <p>Wind Speed: {meteoData.current_weather.windspeed} mph</p>
          <p>
            Precipitation:{' '}
            {meteoData.current_weather.precipitation !== undefined
              ? meteoData.current_weather.precipitation
              : 0}{' '}
            inches
          </p>
          <p>Humidity: {weatherData.main.humidity} %</p>
        </div>
      )}

      {!weatherData && !meteoData && (
        <p>Enter a city name to get weather information</p>
      )}
    </div>
  );
}
