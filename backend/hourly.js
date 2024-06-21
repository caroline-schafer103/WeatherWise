import { useState } from 'react';

export default function HourlyWeather() {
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
      const url2 = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&hourly=temperature_2m,precipitation_probability,weather_code,wind_speed_10m&temperature_unit=fahrenheit&wind_speed_unit=mph`;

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
      <h1>Hourly Weather Information</h1>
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
          <h2>Hourly Forecast for {city}</h2>
          <ul>
            {meteoData.hourly.temperature_2m.map((temp, index) => (
              <li key={index}>
                <p>
                  Hour {index}:00 : {temp}°F
                </p>
                <p>Weather Code: {meteoData.hourly.weather_code[index]}</p>
                <p>
                  Precipitation Probability:{' '}
                  {meteoData.hourly.precipitation_probability[index]}
                </p>
                <p>Wind Speed: {meteoData.hourly.wind_speed_10m[index]}</p>
              </li>
            ))}
          </ul>
        </div>
      )}

      {!weatherData && !meteoData && (
        <p>Enter a city name to get weather information</p>
      )}
    </div>
  );
}
