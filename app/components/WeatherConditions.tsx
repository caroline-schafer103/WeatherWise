import React from 'react';
import { WiDaySunny, WiRain, WiThermometer, WiStrongWind, WiHumidity, WiThunderstorm, WiSnow, WiCloudy, WiFog } from 'react-icons/wi'; 




interface WeatherConditionsProp {
    temperature: number;
    precipatation: string;
    chanceOfRain: number;
    wind: number;
    humidity: number; 

  }

  const WeatherConditions: React.FC<WeatherConditionsProp> = ({ temperature, precipatation, chanceOfRain, wind, humidity }) => {

    const getTemperatureIcon = (temp: number) => {
        if (temp > 70) {
            return <WiThermometer className = "tempHot" size = {100} /> 
        }
        else if (temp > 40) {
            return <WiThermometer className = "tempMild" size = {100}/> 
        }
        else {
            return <WiThermometer className = "tempCold" size = {100}/> 
        }
    }

    const getPrecipitationIcon = (prec: String) => {
        if (prec === "Clear Sky") {
          return <WiDaySunny className = "sunny" size = {100} />
        }
        else if (prec === "Rain") {
          return <WiRain className = "rain" size = {100} />
        }
        else if (prec === "Cloudy") {
          return <WiCloudy className = "cloudy" size = {100} />
        }
        else if (prec === "Fog") {
          return <WiFog className = "fog" size = {100} />
        }
        else if (prec === "Snow") {
          return <WiSnow className = "snow" size = {100} />
        }
        else if (prec === "Thunderstorm") {
          return <WiThunderstorm className = "thunderstorm" size = {100} />
        }
      }
    
    return (
        <div className = "WeatherConditionsContainer">
            <div className = "condition-card">
                <h2>Temperature</h2>
                {getTemperatureIcon(temperature)}
                <h3>{temperature}°F</h3>
            </div>
            <div className = "condition-card">
                <h2>Precipitation</h2>
                {getPrecipitationIcon(precipatation)}
                <h3>{chanceOfRain}%</h3>
            </div>
            <div className = "condition-card">
                <h2>Wind</h2>
                <WiStrongWind className = "wind" size = {100} />
                <h3>{temperature}°F</h3>
            </div>
            <div className = "condition-card">
                <h2>Humditiy</h2>
                <WiHumidity className = "humidity" size = {100} />
                <h3>{humidity}%</h3>
            </div>

            
        </div>
    );
  };

 
  
  export default WeatherConditions;