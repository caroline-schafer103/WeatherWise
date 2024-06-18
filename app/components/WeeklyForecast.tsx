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
    isFahrenheit: boolean;
    convertTemp: (temp: number) => number;
}

interface TempCardProps {
  temp: number;
  isFahrenheit: boolean;
  convertTemp: (temp: number) => number;
}

const HighCard: React.FC<TempCardProps> = ({ temp, isFahrenheit, convertTemp }) => {
  return (
    <div className = "data">
      <p>{convertTemp(temp)}{isFahrenheit ? '°F' : '°C'}</p>
      <p className = "label">high</p>
    </div>
  )
}


const LowCard: React.FC<TempCardProps> = ({ temp, isFahrenheit, convertTemp }) => {
  return (
    <div className = "data">
      <p>{convertTemp(temp)}{isFahrenheit ? '°F' : '°C'}</p>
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

const WeeklyForecast: React.FC<WeeklyForcastProps> = ({ weeklyForecastData, isFahrenheit, convertTemp }) => {

    return (
        <div className = "weeklyForecastContainer">
            {weeklyForecastData.map((weeklyData, index) => (
                <div className = "dayCard" key = {index}>
                    <div className = "day">
                        <p>{weeklyData.day}</p>
                    </div>
                    <div className = "dayData">
                        <HighCard 
                          temp = {weeklyData.high}
                          isFahrenheit = {isFahrenheit}
                          convertTemp = {convertTemp}/>
                        <LowCard
                          temp = {weeklyData.low}
                          isFahrenheit = {isFahrenheit}
                          convertTemp = {convertTemp}/>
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