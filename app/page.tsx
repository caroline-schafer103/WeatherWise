"use client";

import HourlyForecast from "./HourlyForecast";
import WeeklyForecast from "./WeeklyForecast";
import Settings from "./Settings";
import Navbar from "./components/Navbar";
import React, {useState} from "react"; 

export default function Home() {

  const forecastData = [
    { weather: 'sunny', temperature: 20, time: '10:00am' },
    { weather: 'rainy', temperature: 18, time: '11:00am' },
    { weather: 'rainy', temperature: 18, time: '12:00pm' },
    { weather: 'rainy', temperature: 18, time: '1:00pm' },
    { weather: 'rainy', temperature: 18, time: '2:00pm' },
    { weather: 'rainy', temperature: 18, time: '3:00pm' },
    { weather: 'rainy', temperature: 18, time: '4:00pm' },
    { weather: 'rainy', temperature: 18, time: '5:00pm' },
    { weather: 'rainy', temperature: 18, time: '6:00pm' },
    { weather: 'rainy', temperature: 18, time: '7:00pm' },
    { weather: 'rainy', temperature: 18, time: '8:00pm' },
    { weather: 'rainy', temperature: 18, time: '9:00pm' },
    { weather: 'rainy', temperature: 18, time: '10:00pm' },
    { weather: 'rainy', temperature: 18, time: '11:00pm' },
    { weather: 'rainy', temperature: 18, time: '12:00am' },
    { weather: 'rainy', temperature: 18, time: '1:00am' },
    { weather: 'rainy', temperature: 18, time: '2:00am' },
    { weather: 'rainy', temperature: 18, time: '3:00am' },
    { weather: 'rainy', temperature: 18, time: '4:00am' },
    { weather: 'rainy', temperature: 18, time: '5:00am' },
    { weather: 'rainy', temperature: 18, time: '6:00am' },
    { weather: 'rainy', temperature: 18, time: '7:00am' },
    { weather: 'rainy', temperature: 18, time: '8:00am' },
    { weather: 'rainy', temperature: 18, time: '9:00am' },

  ];

  const weeklyData = [
    {day: "Today", high: 100, low: 20, weather: "sunny", chanceOfRain: 10},
    {day: "Tuesday", high: 100, low: 20, weather: "sunny", chanceOfRain: 12},
    {day: "Wednesday", high: 100, low: 20, weather: "sunny", chanceOfRain: 13},
    {day: "Thursday", high: 100, low: 20, weather: "rainy", chanceOfRain: 14},
    {day: "Friday", high: 100, low: 20, weather: "rainy", chanceOfRain: 100},
    {day: "Saturday", high: 100, low: 20, weather: "sunny", chanceOfRain: 20},
    {day: "Sunday", high: 100, low: 20, weather: "rainy", chanceOfRain: 50}
  ]

  const [isFahrenheit, setIsFahrenheit] = useState(true);

  const handleTempChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setIsFahrenheit(e.target.value === "fahrenheit");
  }

  const convertTemp = (temp: number) => {
    if (isFahrenheit) {
        return Math.round(temp);
    }
    else {
        return Math.round((temp - 32) * 5/9);
    }
}

  return (
    <main>

      <Navbar />

      <HourlyForecast
        forecastData={forecastData}
        isFahrenheit = {isFahrenheit}
        convertTemp = {convertTemp}
      />
      <WeeklyForecast
        weeklyForecastData={weeklyData}
        isFahrenheit = {isFahrenheit}
        convertTemp = {convertTemp}
      />
      <Settings
        isFahrenheit = {isFahrenheit}
        handleTempChange = {handleTempChange}/>

      
    </main>
  );
}
