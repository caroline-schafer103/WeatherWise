import { useState } from 'react';

export default function DailyWeather() {
  const [city, setCity] = useState('');
  const [weatherData, setWeatherData] = useState(null);
  const [meteoData, setMeteoData] = useState(null);
  const [error, setError] = useState('');

  const handleSearch = async (cityParam) => {
    setError('');
    setWeatherData(null);
    setMeteoData(null);

    if (cityParam.trim() === '') {
      setError('Please enter a city name');
      return;
    }

    try {
      const apiKey1 = '9b8505bdc49bc9746c25796f9f06ef67';
      const url1 = `https://api.openweathermap.org/data/2.5/weather?q=${cityParam}&appid=${apiKey1}`;

      const weatherResponse = await fetch(url1);
      const weatherJson = await weatherResponse.json();

      if (weatherJson.cod !== 200) {
        setError(weatherJson.message);
        return;
      }

      setWeatherData(weatherJson);

      const latitude = weatherJson.coord.lat;
      const longitude = weatherJson.coord.lon;
      const url2 = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max&temperature_unit=fahrenheit&timezone=America%2FNew_York`;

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
      <h1>Daily Weather Information</h1>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSearch(city);
        }}
      >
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
          <h2>Daily Weather for {city}</h2>
          {meteoData.daily.temperature_2m_max.map((high, index) => (
            <div key={index}>
              <p>Day {index + 1}</p>
              <p>High: {high}°F</p>
              <p>Low: {meteoData.daily.temperature_2m_min[index]}°F</p>
              <p>Weather Code: {meteoData.daily.weather_code[index]}</p>
              <p>
                Precipitation Chance:{' '}
                {meteoData.daily.precipitation_probability_max[index]}%
              </p>
            </div>
          ))}
        </div>
      )}

      {!weatherData && !meteoData && (
        <p>Enter a city name to get weather information</p>
      )}
    </div>
  );
}
