'use client';
import Link from 'next/link';
import React, { useState, ChangeEvent, KeyboardEvent, useRef, RefObject } from 'react';
import { FaCalendarAlt, FaMapMarkerAlt, FaCog } from 'react-icons/fa';

type NavProps = {
  hourlySection: RefObject<HTMLElement>;
  dailyConditionsSection: RefObject<HTMLElement>;
  weeklySection: RefObject<HTMLElement>;
  comparatorSection: RefObject<HTMLElement>;
};


const Navbar: React.FC<NavProps> = ({ hourlySection, dailyConditionsSection, weeklySection, comparatorSection  }) => {

  
  const scrollToSection = (ref: RefObject<HTMLElement>) => {
    ref.current?.scrollIntoView({ behavior: 'smooth' });
  };
  
  return (
    <nav>
      <div className="navbar-container">
        <div className="navbar-left">
          <h1>Weather Wise</h1>
        </div>
        <div className = "navbar-center">
          <button onClick={() => scrollToSection(hourlySection)}>Hourly Forecast</button>
          <button onClick={() => scrollToSection(dailyConditionsSection)}>Today's Weather</button>
          <button onClick={() => scrollToSection(weeklySection)}>Weekly Forecast</button>
          <button onClick={() => scrollToSection(comparatorSection)}>Compare Cities</button>
        </div>
        <div className="navbar-right">
          <button className="icon-button">
            <FaCog className="navbar-icon" />
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
