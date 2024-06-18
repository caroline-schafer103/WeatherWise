import React from 'react';

interface CityDisplayProps {
    city: String;
    stateOrCountry: String;

  }

  const CityDisplay: React.FC<CityDisplayProps> = ({ city, stateOrCountry }) => {
    
    return (
      <div className = "cityDisplayContainer">
          <h1 className = "city">{city}</h1>
          <h3 className = "stateOrCountry">{stateOrCountry}</h3>
      </div>

    );
  };
  
  export default CityDisplay;