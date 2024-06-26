'use client';

import React, { useEffect, useState } from 'react';
import {
  WiDaySunny,
  WiRain,
  WiThermometer,
  WiStrongWind,
  WiHumidity,
  WiThunderstorm,
  WiSnow,
  WiCloudy,
  WiFog,
} from 'react-icons/wi';

interface WeatherConditionsProp {
  temperature: number;
  precipitation: string;
  chanceOfRain: number;
  wind: number;
  humidity: number;
  isFahrenheit: boolean;
}

const WeatherConditions: React.FC<WeatherConditionsProp> = ({
  temperature,
  precipitation,
  chanceOfRain,
  wind,
  humidity,
  isFahrenheit,
}) => {
  const [displayTemperature, setDisplayTemperature] = useState<number | null>(
    null
  );
  const [displayUnit, setDisplayUnit] = useState<string | null>(null);

  useEffect(() => {
    const convertTemp = (temp: number) => {
      if (isFahrenheit) {
        return Math.round(temp);
      } else {
        return Math.round(((temp - 32) * 5) / 9);
      }
    };
    setDisplayTemperature(convertTemp(temperature));
    setDisplayUnit(isFahrenheit ? '°F' : '°C');
  }, [temperature, isFahrenheit]);

  const getTemperatureIcon = (temp: number) => {
    if (temp > 70) {
      return <WiThermometer className="tempHot" />;
    } else if (temp > 40) {
      return <WiThermometer className="tempMild" />;
    } else {
      return <WiThermometer className="tempCold" />;
    }
  };

  const getPrecipitationIcon = (prec: String) => {
    if (prec === 'Clear Sky') {
      return <WiDaySunny className="sunny" />;
    } else if (prec === 'Rain') {
      return <WiRain className="rain" />;
    } else if (prec === 'Cloudy') {
      return <WiCloudy className="cloudy" />;
    } else if (prec === 'Fog') {
      return <WiFog className="fog" />;
    } else if (prec === 'Snow') {
      return <WiSnow className="snow" />;
    } else if (prec === 'Thunderstorm') {
      return <WiThunderstorm className="thunderstorm" />;
    }
  };

  return (
    <div className="WeatherConditionsContainer">
      <div className="condition-card">
        <h2>Temperature</h2>
        {getTemperatureIcon(temperature)}
        <h3>
          {displayTemperature !== null ? displayTemperature : 'Loading...'}
          {displayUnit !== null ? displayUnit : ''}
        </h3>
      </div>
      <div className="condition-card">
        <h2>Precipitation</h2>
        {getPrecipitationIcon(precipitation)}
        <h3>{chanceOfRain}%</h3>
      </div>
      <div className="condition-card">
        <h2>Wind</h2>
        <WiStrongWind className="wind" />
        <h3>{wind} MPH</h3>
      </div>
      <div className="condition-card">
        <h2>Humidity</h2>
        <WiHumidity className="humidity" />
        <h3>{humidity}%</h3>
      </div>
    </div>
  );
};

export default WeatherConditions;
