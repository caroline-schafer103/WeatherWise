import CityDisplay from "./CityDisplay";
import HourlyForecast from "./HourlyForecast";
import WeatherConditions from "./WeatherConditions";
import WeeklyForecast from "./WeeklyForecast";
import {
  WiDaySunny,
  WiRain,
  WiCloudy,
  WiFog,
  WiSnow,
  WiThunderstorm,
} from 'react-icons/wi';
import React, { useState, ChangeEvent, KeyboardEvent } from 'react';
import { PiCity } from "react-icons/pi";

interface CityComparatorProps {
    city: String;
    stateOrCountry: String;
    hourlyData: HourData[];
    isFahrenheit: boolean;
    convertTemp: (temp: number) => number;
    convertTime: (time: String) => String;
    temperature: number;
    precipatation: string;
    chanceOfRain: number;
    wind: number;
    humidity: number; 
    setSearch: React.Dispatch<React.SetStateAction<string>>;
    search: string;
    handleEnter: (value: string) => void;
}

const CityComparator: React.FC<CityProps> = ({city, stateOrCountry, hourlyData, isFahrenheit, convertTemp, convertTime, temperature, precipatation, chanceOfRain, wind, humidity, setSearch, search, handleEnter}) => {
    return (
        <div className = "cityComparatorContainer">
            <City
                city = "Boston"
                stateOrCountry = "MA"
                hourlyData={hourlyData}
                isFahrenheit = {true}
                convertTemp={convertTemp}
                convertTime={convertTime}
                temperature={50}
                precipatation='cloudy'
                chanceOfRain={40}
                wind={40}
                humidity={40}
                setSearch={setSearch}
                search={search}
                handleEnter={handleEnter}
            />
            <City
                city = "Boston"
                stateOrCountry = "MA"
                hourlyData={hourlyData}
                isFahrenheit = {true}
                convertTemp={convertTemp}
                convertTime={convertTime}
                temperature={50}
                precipatation='cloudy'
                chanceOfRain={40}
                wind={40}
                humidity={40}
                setSearch={setSearch}
                search={search}
                handleEnter={handleEnter}
            />
        </div>
    )
}

interface CityProps {
    city: String;
    stateOrCountry: String;
    hourlyData: HourData[];
    isFahrenheit: boolean;
    convertTemp: (temp: number) => number;
    convertTime: (time: String) => String;
    temperature: number;
    precipatation: string;
    chanceOfRain: number;
    wind: number;
    humidity: number; 
    setSearch: React.Dispatch<React.SetStateAction<string>>;
    search: string;
    handleEnter: (value: string) => void;
  }

interface HourData {
    weather: string;
    temperature: number;
    time: string;
}

const City: React.FC<CityProps> = ({city, stateOrCountry, hourlyData, isFahrenheit, convertTemp, convertTime, temperature, precipatation, chanceOfRain, wind, humidity, setSearch, search, handleEnter}) => {

    const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
        if (event.key === 'Enter') {
          setSearch(event.currentTarget.value);
          handleEnter(event.currentTarget.value);
        }
      };

    const handleInputChange = (event: ChangeEvent<HTMLInputElement>) => {
    setSearch(event.target.value);
    };

    return (
        <div className = "cityContainer">
            <div>
            <input
                type="text"
                placeholder="Search"
                className="search-input"
                value={search}
                onChange={handleInputChange}
                onKeyDown={handleKeyDown}
            />
            </div>
            <CityDisplay
                city={city}
                stateOrCountry={stateOrCountry}
            />
            <HourlyForecast
                forecastData={hourlyData}
                isFahrenheit={isFahrenheit}
                convertTemp={convertTemp}
                convertTime={convertTime}>
            </HourlyForecast>
            <WeatherConditions
                temperature={temperature}
                precipatation={precipatation}
                chanceOfRain={chanceOfRain}
                wind={wind}
                humidity={humidity}
            />
        </div>
    )
}

export default CityComparator;