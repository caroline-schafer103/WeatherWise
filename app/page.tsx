'use client';

import dynamic from 'next/dynamic';
import HourlyForecast from './components/HourlyForecast';
import WeeklyForecast from './components/WeeklyForecast';
import Settings from './components/Settings';
import Navbar from './components/Navbar';
import CityDisplay from './components/CityDisplay';
import DateDisplay from './components/DateDisplay';
import WeatherConditions from './components/WeatherConditions';
import useLocalStorage from './useLocalStorage';
import AskNotificationPermission from './AskNotificationPermission';
import MapComponent from './components/MapComponent';
import Search from './components/Search';
import React, { useState, useEffect, useRef, RefObject } from 'react';
import getCurrentEasternTimeHour from '../backend/time';
import NotifyUser from './NotifyUser';
import Providers from '../context/ThemeContext';
import City from './components/CityComparator';
import CityComparator from './components/CityComparator';
import NotificationManager from './components/NotificationManager';

const WEATHER_CODES: { [key: string]: string } = {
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

export default function Home() {
  const [search, setSearch] = useState('');
  const [city, setCity] = useState('');
  const [weatherData, setWeatherData] = useState<any>(null);
  const [error, setError] = useState('');
  //for weekly
  const [meteoData, setMeteoData] = useState<any>(null);
  const [weeklyforecastData, setWeeklyForecastData] = useState([]);
  //for hourly
  const [meteoData2, setMeteoData2] = useState<any>(null);
  const [hourlyforecastData, setHourlyForecastData] = useState([]);
  //for curren//for hourly
  const [meteoData3, setMeteoData3] = useState<any>(null);
  const [humidity, setHumidity] = useState(0);
  let temperature: number = 0;
  let precipitation: string = '';
  let chanceOfRain: number = 0;
  let wind: number = 0;

  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const DynamicMapComponent = dynamic(
    () => import('./components/MapComponent'),
    {
      ssr: false, // This disables server-side rendering for the MapComponent
    }
  );

  const toggleSettings = () => {
    setIsSettingsOpen((prev) => !prev);
  };

  // Geolocation API to get user's current location
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          fetchWeatherByCoordinates(latitude, longitude);
        },
        (error) => {
          console.error('Error getting location: ', error);

          // Fallback to default city NYC
          handleSearch('New York');
        }
      );
    } else {
      console.error('Geolocation is not supported by this browser.');

      // Fallback to default city NYC
      handleSearch('New York');
    }
  }, []);

  const fetchWeatherByCoordinates = async (
    latitude: number,
    longitude: number
  ) => {
    setError('');
    setWeatherData(null);
    setMeteoData(null);

    try {
      const apiKey1 = '9b8505bdc49bc9746c25796f9f06ef67';
      const url1 = `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&appid=${apiKey1}`;

      const weatherResponse = await fetch(url1);
      const weatherJson = await weatherResponse.json();

      if (weatherJson.cod != 200) {
        setError(weatherJson.message);
        return;
      }
      handleEnter(weatherJson.name);
    } catch (error) {
      console.error('Error fetching weather data: ', error);
      setError('Error fetching weather data.');
    }
  };

  const handleSearch = async (cityParam: string) => {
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
      setHumidity(weatherJson.main.humidity);
      //url2 is for weekly report
      const url2 = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max&temperature_unit=fahrenheit&timezone=America%2FNew_York`;
      const meteoResponse = await fetch(url2);
      const meteoJson = await meteoResponse.json();

      setMeteoData(meteoJson);

      //url 3 is for hourly report
      const url3 = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&hourly=temperature_2m,precipitation_probability,weather_code,wind_speed_10m&temperature_unit=fahrenheit&wind_speed_unit=mph&forecast_days=3`;
      const meteoResponse2 = await fetch(url3);
      const meteoJson2 = await meteoResponse2.json();
      setMeteoData2(meteoJson2);

      //url 4 is for current report
      const url4 = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true&temperature_unit=fahrenheit&wind_speed_unit=mph&precipitation_unit=inch&timezone=America%2FNew_York&forecast_days=1`;
      const meteoResponse3 = await fetch(url4);
      const meteoJson3 = await meteoResponse3.json();
      setMeteoData3(meteoJson3);
    } catch (error) {
      console.error('Error fetching weather data:', error);
      setError('Error fetching weather data.');
    }
  };

  const handleEnter = (value: string) => {
    setSearch(value);
    setCity(value);
    handleSearch(value);
    NotifyUser(false, false, false, false, false, value);
  };

  //useEffect for weekly
  useEffect(() => {
    if (meteoData) {
      const month = new Date().toLocaleString('default', { month: 'long' });
      const currentDay = new Date().getDate();
      const newForecastData = meteoData.daily.temperature_2m_max.map(
        (high: number, index: number) => {
          const nextDay = currentDay + index;
          const nextDate = new Date();
          nextDate.setDate(nextDay);
          const nextDayOfMonth = nextDate.getDate();
          const nextMonth = nextDate.toLocaleString('default', {
            month: 'long',
          });

          return {
            day: nextMonth + ' ' + String(nextDayOfMonth),
            high: Math.round(high),
            low: Math.round(meteoData.daily.temperature_2m_min[index]),
            weather: WEATHER_CODES[String(meteoData.daily.weather_code[index])],
            chanceOfRain: meteoData.daily.precipitation_probability_max[index],
          };
        }
      );

      setWeeklyForecastData(newForecastData);
    }
  }, [meteoData]);

  //useEffect for hourly
  useEffect(() => {
    if (meteoData2) {
      const newForecastData = meteoData2.hourly.temperature_2m
        .slice(0, 24)
        .map((high: number, index: number) => ({
          weather:
            WEATHER_CODES[
              String(
                meteoData2.hourly.weather_code[
                  4 + getCurrentEasternTimeHour() + index
                ]
              )
            ],
          temperature: Math.round(
            meteoData2.hourly.temperature_2m[
              4 + getCurrentEasternTimeHour() + index
            ]
          ),
          time: `${(getCurrentEasternTimeHour() + 1 + index) % 24}:00`,
        }));

      setHourlyForecastData(newForecastData);
    }
  }, [meteoData2]);

  //get Info for current
  if (meteoData3 && meteoData3.current_weather) {
    temperature = Math.round(meteoData3.current_weather.temperature);
    precipitation =
      WEATHER_CODES[String(meteoData3.current_weather.weathercode)];
    chanceOfRain =
      meteoData2.hourly.precipitation_probability[getCurrentEasternTimeHour()];
    wind = meteoData3.current_weather.windspeed;
  }

  const [isFahrenheit, setIsFahrenheit] = useLocalStorage('isFahrenheit', true);
  const [isMilitary, setIsMilitary] = useLocalStorage('isMilitary', true);

  const handleTempChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // e.preventDefault();
    setIsFahrenheit(e.target.value == 'fahrenheit');
  };

  const convertTemp = (temp: number) => {
    if (isFahrenheit) {
      return Math.round(temp);
    } else {
      return Math.round(((temp - 32) * 5) / 9);
    }
  };

  const handleTimeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // e.preventDefault();
    setIsMilitary(e.target.value === 'military');
  };

  const convertTime = (time: String) => {
    if (isMilitary) {
      return time;
    } else {
      let hourString = time.substring(0, 2);
      let hour = parseInt(hourString, 10);
      let m = '';
      if (hour > 12) {
        hour = hour - 12;
        m = 'PM';
      } else if (hour === 12) {
        m = 'PM';
      } else {
        m = 'AM';
        if (hour == 0) {
          hour = 12;
        }
      }
      return `${hour}${m}`;
    }
  };

  useEffect(() => {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker
        .register('/service-worker.js')
        .then((registration) => console.log('scope is: ', registration.scope));
    }
  }, []);

  const topSection = useRef(null);
  const hourlySection = useRef(null);
  const dailyConditionsSection = useRef(null);
  const weeklySection = useRef(null);
  const comparatorSection = useRef(null);

  const [notificationPermission, setNotificationPermission] = useState(
    typeof Notification !== 'undefined' ? Notification.permission : 'denied'
  );
  const [areNotificationsEnabled, setAreNotificationsEnabled] = useLocalStorage(
    'areNotificationsEnabled',
    false
  );
  const [currentTemp, setCurrentTemp] = useLocalStorage(
    'currentTemp',
    areNotificationsEnabled
  );
  const [highsAndLows, setHighsAndLows] = useLocalStorage(
    'highsAndLows',
    areNotificationsEnabled
  );
  const [currentConditions, setCurrentConditions] = useLocalStorage(
    'currentConditions',
    areNotificationsEnabled
  );
  const [nextRain, setNextRain] = useLocalStorage(
    'nextRain',
    areNotificationsEnabled
  );

  let cityName = 'New York'; //default

  useEffect(() => {
    // This code will run after the component is mounted on the client side
    let inputElement = document.querySelector('.search-input');

    if (inputElement !== null) {
      cityName = (inputElement as HTMLInputElement).value;
      // Use cityName or update state as needed
    }
  }, []); // Empty dependency array means this effect runs only once after mount

  const handleCheckboxChange = () => {
    if (!areNotificationsEnabled && notificationPermission !== 'granted') {
      AskNotificationPermission();
    }
    setAreNotificationsEnabled(!areNotificationsEnabled);
  };

  const handleCustomizationChange =
    (setCheckboxState: React.Dispatch<React.SetStateAction<boolean>>) => () => {
      setCheckboxState((prevState: boolean) => !prevState);
    };

  return (
    <Providers>
      <section ref={topSection}>
        <main className={isSettingsOpen ? 'blurred' : ''}>
          <Navbar
            topSection={topSection}
            hourlySection={hourlySection}
            dailyConditionsSection={dailyConditionsSection}
            weeklySection={weeklySection}
            comparatorSection={comparatorSection}
            toggleSettings={toggleSettings}
          />

          <DateDisplay />

          <Search
            search={search}
            setSearch={setSearch}
            handleEnter={handleEnter}
          />

          <CityDisplay
            city={weatherData?.name || ''}
            stateOrCountry={weatherData?.sys?.country || ''}
          />

          <section ref={hourlySection}>
            <HourlyForecast
              forecastData={hourlyforecastData}
              isFahrenheit={isFahrenheit}
              convertTemp={convertTemp}
              convertTime={convertTime}
            />
          </section>

          <section ref={dailyConditionsSection}>
            <WeatherConditions
              temperature={temperature}
              precipitation={precipitation}
              chanceOfRain={chanceOfRain}
              wind={wind}
              humidity={humidity}
              isFahrenheit={isFahrenheit}
            />
          </section>

          <section ref={weeklySection}>
            <WeeklyForecast
              weeklyForecastData={weeklyforecastData}
              isFahrenheit={isFahrenheit}
              convertTemp={convertTemp}
            />
          </section>

          <section ref={comparatorSection}>
            <CityComparator
              city="Boston"
              stateOrCountry="MA"
              hourlyData={hourlyforecastData}
              isFahrenheit={true}
              convertTemp={convertTemp}
              convertTime={convertTime}
              temperature={50}
              precipitation="cloudy"
              chanceOfRain={40}
              wind={40}
              humidity={40}
              setSearch={setSearch}
              search={search}
              handleEnter={handleEnter}
            />
          </section>
          <DynamicMapComponent />
        </main>
      </section>

      {isSettingsOpen && (
        <div className="settings-overlay">
          <Settings
            isFahrenheit={isFahrenheit}
            handleTempChange={handleTempChange}
            isMilitary={isMilitary}
            handleTimeChange={handleTimeChange}
            askNotificationPermission={AskNotificationPermission}
            notificationPermission={notificationPermission}
            closeSettings={toggleSettings}
            areNotificationsEnabled={areNotificationsEnabled}
            handleCheckboxChange={handleCheckboxChange}
            currentTemp={currentTemp}
            handleCustomizationChange={handleCustomizationChange}
            setCurrentTemp={setCurrentTemp}
            highsAndLows={highsAndLows}
            setHighsAndLows={setHighsAndLows}
            currentConditions={currentConditions}
            setCurrentConditions={setCurrentConditions}
            nextRain={nextRain}
            setNextRain={setNextRain}
          />
        </div>
      )}
      <NotificationManager
        areNotificationsEnabled={areNotificationsEnabled}
        notificationPermission={notificationPermission}
        currentConditions={currentConditions}
        currentTemp={currentTemp}
        highsAndLows={highsAndLows}
        nextRain={nextRain}
        isFahrenheit={isFahrenheit}
        cityName={cityName}
      />
    </Providers>
  );
}
