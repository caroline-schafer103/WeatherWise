import React from 'react';


  const DateDisplay = () => {

    const date = new Date();
    const suffix = ['th', 'st', 'nd', 'rd'];
    let day = date.getDate();
    let relevantDigits = (day < 30) ? day % 20 : day % 30;
    let suffixIndex = (relevantDigits <= 3) ? relevantDigits : 0;

    return (
      <div className = "dateDisplayContainer">
          <h3>{date.toLocaleString('default', {month: 'long'})} {day}{suffix[suffixIndex]} {date.getFullYear()}</h3>
      </div>

    );
  };
  
  export default DateDisplay;