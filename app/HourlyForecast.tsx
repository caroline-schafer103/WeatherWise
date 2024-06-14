import React from 'react';
import { WiDaySunny, WiRain } from 'react-icons/wi'; // import other icons as needed

interface HourData {
    weather: string;
    temperature: number;
    time: string;
  }

interface HourlyForecastProps {
    forecastData: HourData[];
  }

  const HourlyForecast: React.FC<HourlyForecastProps> = ({ forecastData }) => {
    return (
      <div className = "container" >
            <div className = "hourlyForecastContainer">
                {forecastData.map((hourData, index) => (
                    <div className = "card"
                        key={index}>
                {hourData.weather === 'sunny' ? <WiDaySunny size={32} /> : <WiRain size={32} />}
              <p>{hourData.temperature}°C</p>
              <p>{hourData.time}</p>
            </div>
          ))}
        </div>
      </div>
    );
  };
  
  export default HourlyForecast;