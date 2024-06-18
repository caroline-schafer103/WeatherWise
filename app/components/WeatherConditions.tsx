import React from 'react';

interface HourData {
    weather: string;
    temperature: number;
    time: string;
  }

interface HourlyForecastProps {
    forecastData: HourData[];
    isFahrenheit: boolean; 
    convertTemp: (temp: number) => number;
    convertTime: (time: String) => String;

  }

  const WeatherConditions: React.FC<HourlyForecastProps> = ({ forecastData, isFahrenheit, convertTemp, convertTime }) => {

    
    return (
      <div className = "hourlyForecastContainer">
          {forecastData.map((hourData, index) => (
              <div className = "card"
                  key={index}>
          <p>{convertTemp(hourData.temperature)}{isFahrenheit ? '°F' : '°C'}</p>
          <p className = "time">{convertTime(hourData.time)}</p>
      </div>
    ))}
  </div>
    );
  };
  
  export default WeatherConditions;