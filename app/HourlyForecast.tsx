import React from 'react';
import { WiDaySunny, WiRain } from 'react-icons/wi'; // import other icons as needed

interface HourData {
    weather: string;
    temperature: number;
    time: string;
  }

interface HourlyForecastProps {
    forecastData: HourData[];
    isFahrenheit: boolean; 
    convertTemp: (temp: number) => number;
  }

  const HourlyForecast: React.FC<HourlyForecastProps> = ({ forecastData, isFahrenheit, convertTemp }) => {

  

    const getIcon = (weather: String) => {
      return (
        weather === "sunny" ? <WiDaySunny size = {32} /> : <WiRain size = {32} />
      );
    }
    


    return (
      <div className = "container" >
            <div className = "hourlyForecastContainer">
                {forecastData.map((hourData, index) => (
                    <div className = "card"
                        key={index}>
                {getIcon(hourData.weather)}
                <p>{convertTemp(hourData.temperature)}{isFahrenheit ? '°F' : '°C'}</p>
                <p>{hourData.time}</p>
            </div>
          ))}
        </div>
      </div>
    );
  };
  
  export default HourlyForecast;