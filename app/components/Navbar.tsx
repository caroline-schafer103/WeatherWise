'use client';
import Link from 'next/link';
import React, {
  useState,
  ChangeEvent,
  KeyboardEvent,
  useRef,
  RefObject,
} from 'react';
import { FaCalendarAlt, FaMapMarkerAlt, FaCog, FaBars } from 'react-icons/fa';

type NavProps = {
  topSection: RefObject<HTMLElement>;
  hourlySection: RefObject<HTMLElement>;
  dailyConditionsSection: RefObject<HTMLElement>;
  weeklySection: RefObject<HTMLElement>;
  comparatorSection: RefObject<HTMLElement>;
  toggleSettings: () => void;
};

const Navbar: React.FC<NavProps> = ({
  topSection,
  hourlySection,
  dailyConditionsSection,
  weeklySection,
  comparatorSection,
  toggleSettings,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const navbarHeight = 90; // Set the height of your fixed navbar here

  const scrollToSection = (ref: RefObject<HTMLElement>) => {
    if (ref.current) {
      const topPosition =
        ref.current.getBoundingClientRect().top +
        window.pageYOffset -
        navbarHeight;
      window.scrollTo({
        top: topPosition,
        behavior: 'smooth',
      });
    }
  };

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  return (
    <nav>
      <div className="navbar-container">
        <div className="navbar-left">
          <button onClick={() => scrollToSection(topSection)}>
            <h1>WeatherWise</h1>
          </button>
        </div>
        <div className="navbar-center">
          <button onClick={() => scrollToSection(hourlySection)}>
            Hourly Forecast
          </button>
          <button onClick={() => scrollToSection(dailyConditionsSection)}>
            Today&apos;s Weather
          </button>
          <button onClick={() => scrollToSection(weeklySection)}>
            Weekly Forecast
          </button>
          <button onClick={() => scrollToSection(comparatorSection)}>
            Compare Cities
          </button>
        </div>
        <div className="navbar-right">
          <button className="icon-button" onClick={toggleSettings}>
            <FaCog className="navbar-icon" />
          </button>
          <button className="hamburger" onClick={toggleMenu}>
            <FaBars className="navbar-icon" />
          </button>
        </div>
      </div>
      {menuOpen && (
        <div className="navbar-dropdown">
          <button
            onClick={() => {
              scrollToSection(hourlySection);
              toggleMenu();
            }}
          >
            Hourly Forecast
          </button>
          <button
            onClick={() => {
              scrollToSection(dailyConditionsSection);
              toggleMenu();
            }}
          >
            Today&apos;s Weather
          </button>
          <button
            onClick={() => {
              scrollToSection(weeklySection);
              toggleMenu();
            }}
          >
            Weekly Forecast
          </button>
          <button
            onClick={() => {
              scrollToSection(comparatorSection);
              toggleMenu();
            }}
          >
            Compare Cities
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
