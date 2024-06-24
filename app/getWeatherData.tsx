'use client';
import getCurrentEasternTimeHour from '../backend/time';

let hashMap: { [key: string]: string } = {
  '0': 'Clear Sky',
  '1': 'Clear Sky',
  '2': 'Cloudy',
  '3': 'Cloudy',
  '45': 'Fog',
  '48': 'Fog',
  '51': 'Rain',
  '53': 'Rain',
  '55': 'Rain',
  '61': 'Rain',
  '63': 'Rain',
  '65': 'Rain',
  '66': 'Rain',
  '67': 'Rain',
  '71': 'Snow',
  '73': 'Snow',
  '75': 'Snow',
  '77': 'Snow',
  '80': 'Rain',
  '81': 'Rain',
  '82': 'Rain',
  '85': 'Snow',
  '86': 'Snow',
  '95': 'Thunderstorm',
  '96': 'Thunderstorm',
  '99': 'Thunderstorm',
};

export async function getWeatherData(cityParam: string) {
  try {
    const apiKey1 = '9b8505bdc49bc9746c25796f9f06ef67';
    const url1 = `https://api.openweathermap.org/data/2.5/weather?q=${cityParam}&appid=${apiKey1}`;

    const weatherResponse = await fetch(url1);
    const weatherJson = await weatherResponse.json();

    if (weatherJson.cod !== 200) {
      throw new Error(weatherJson.message);
    }

    const latitude = weatherJson.coord.lat;
    const longitude = weatherJson.coord.lon;
    const url2 = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max&temperature_unit=fahrenheit&timezone=America%2FNew_York`;

    const meteoResponse = await fetch(url2);
    const meteoJson = await meteoResponse.json();

    const high = Math.round(meteoJson.daily.temperature_2m_max[0]);
    const low = Math.round(meteoJson.daily.temperature_2m_min[0]);

    const url3 = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&hourly=temperature_2m,precipitation_probability,weather_code,wind_speed_10m&temperature_unit=fahrenheit&wind_speed_unit=mph`;
    const meteoResponse2 = await fetch(url3);
    const meteoJson2 = await meteoResponse2.json();

    let timeOfRain;
    const weatherCodeArray = meteoJson2.hourly.weather_code;
    let j = 0;
    for (
      let i = 4 + getCurrentEasternTimeHour();
      i < weatherCodeArray.length;
      i++, j++
    ) {
      if (
        String(weatherCodeArray[i]) == '51' ||
        String(weatherCodeArray[i]) == '53' ||
        String(weatherCodeArray[i]) == '55' ||
        String(weatherCodeArray[i]) == '61' ||
        String(weatherCodeArray[i]) == '63' ||
        String(weatherCodeArray[i]) == '65' ||
        String(weatherCodeArray[i]) == '66' ||
        String(weatherCodeArray[i]) == '67' ||
        String(weatherCodeArray[i]) == '80' ||
        String(weatherCodeArray[i]) == '81' ||
        String(weatherCodeArray[i]) == '82'
      ) {
        timeOfRain = j;
        break;
      }
    }

    const url4 = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true&temperature_unit=fahrenheit&wind_speed_unit=mph&precipitation_unit=inch&timezone=America%2FNew_York&forecast_days=1`;
    const meteoResponse3 = await fetch(url4);
    const meteoJson3 = await meteoResponse3.json();
    console.log(meteoJson3);
    const current = Math.round(meteoJson3.current_weather.temperature);
    const condition = hashMap[String(meteoJson3.current_weather.weathercode)];

    return {
      high,
      low,
      current,
      condition,
      timeOfRain,
    };
  } catch (error) {
    console.error('Error fetching weather data:', error);
    throw error;
  }
}

//The weather
//Rain and time
//High and low
//Weather conditions

//Next time its gonna rain
//weather conditions
//highs lows
//current temp
