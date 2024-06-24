import React from 'react';
import {
  WiDaySunny,
  WiRain,
  WiCloudy,
  WiFog,
  WiSnow,
  WiThunderstorm,
} from 'react-icons/wi'; // import other icons as needed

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

const HourlyForecast: React.FC<HourlyForecastProps> = ({
  forecastData,
  isFahrenheit,
  convertTemp,
  convertTime,
}) => {
  const getIcon = (weather: String) => {
    if (weather === 'Clear Sky') {
      return <WiDaySunny className="sunny" />;
    } else if (weather === 'Rain') {
      return <WiRain className="rain" />;
    } else if (weather === 'Cloudy') {
      return <WiCloudy className="cloudy" />;
    } else if (weather === 'Fog') {
      return <WiFog className="fog" />;
    } else if (weather === 'Snow') {
      return <WiSnow className="snow" />;
    } else if (weather === 'Thunderstorm') {
      return <WiThunderstorm className="thunderstorm" />;
    }
  };

  return (
    <div className="hourlyForecastContainer">
      {forecastData.map((hourData, index) => (
        <div className="card" key={index}>
          <p>
            {convertTemp(hourData.temperature)}
            {isFahrenheit ? '°F' : '°C'}
          </p>
          {getIcon(hourData.weather)}
          <p className="time">{convertTime(hourData.time)}</p>
        </div>
      ))}
    </div>
  );
};

export default HourlyForecast;
