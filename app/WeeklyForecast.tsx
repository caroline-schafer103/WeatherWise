import React from 'react';
import { WiDaySunny, WiRain } from 'react-icons/wi'; 

interface DayData {
    day: String,
    high: number,
    low: number,
    weather: String,
    chanceOfRain: number
}

interface WeeklyForcastProps {
    weeklyForecastData: DayData[];
}

const HighCard = ({high}: {high: number}) => {
  return (
    <div className = "data">
      <p>{high}°C</p>
      <p className = "label">high</p>
    </div>
  )
}


const LowCard = ({low}: {low: number}) => {
  return (
    <div className = "data">
      <p>{low}°C</p>
      <p className = "label">low</p>
    </div>
  )
}

const WeatherCard = ({weather}: {weather: String}) => {

  const getIcon = (weather: String) => {
    return (
        weather === "sunny" ? <WiDaySunny size = {30} color = {"yellow"} /> : <WiRain size = {30} color = {"lightblue"} />
    );
  }

  return (
    <div className = "data">
      {getIcon(weather)}
      <p className = "label">{weather}</p>
    </div>
  )
}

const ChanceOfRainCard = ({chanceOfRain}: {chanceOfRain: number}) => {
  return (
    <div className = "data">
      <p>{chanceOfRain}%</p>
      <p className = "label">chance of rain</p>
    </div>
  )
}

const WeeklyForecast: React.FC<WeeklyForcastProps> = ({ weeklyForecastData }) => {

    return (
        <div className = "weeklyForecastContainer">
            {weeklyForecastData.map((weeklyData, index) => (
                <div className = "dayCard" key = {index}>
                    <div className = "day">
                        <p>{weeklyData.day}</p>
                    </div>
                    <div className = "dayData">
                        <HighCard 
                          high = {weeklyData.high}/>
                        <LowCard
                          low = {weeklyData.low}/>
                        <WeatherCard
                          weather = {weeklyData.weather}/>
                        <ChanceOfRainCard
                          chanceOfRain={weeklyData.chanceOfRain}/>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default WeeklyForecast;