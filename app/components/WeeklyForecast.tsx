import React from 'react';
import { WiDaySunny, WiRain, WiCloudy, WiFog, WiSnow, WiThunderstorm } from 'react-icons/wi'; // import other icons as needed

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
    if (weather === "Clear Sky") {
      return <WiDaySunny className = "sunny" size = {45} />
    }
    else if (weather === "Rain") {
      return <WiRain className = "rain" size = {45} />
    }
    else if (weather === "Cloudy") {
      return <WiCloudy className = "cloudy" size = {45} />
    }
    else if (weather === "Fog") {
      return <WiFog className = "fog" size = {45} />
    }
    else if (weather === "Snow") {
      return <WiSnow className = "snow" size = {45} />
    }
    else if (weather === "Thunderstorm") {
      return <WiThunderstorm className = "thunderstorm" size = {45} />
    }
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


  const getDay = (day: String) => {
    var currentYear = new Date().getFullYear();
    var date = new Date(day + ', ' + currentYear);

    var today = new Date();

    if (date.getFullYear() === today.getFullYear()
        && date.getMonth() === today.getMonth()
        && date.getDate() === today.getDate()) {
          return "Today";
        }
    else {
      var days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
      return days[date.getDay()];
    }

  }

    return (
        <div className = "weeklyForecastContainer">
            {weeklyForecastData.map((weeklyData, index) => (
                <div className = "dayCard" key = {index}>
                    <div className = "day">
                        <p>{getDay(weeklyData.day)}</p>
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