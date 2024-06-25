'use client';

import React, { useEffect, useState, ChangeEvent } from 'react';
import { FaTimes } from 'react-icons/fa';
import NotifyUser from '../NotifyUser';
import ThemeSwitcher from './ThemeSwitcher';

interface SettingsProps {
  handleTempChange: (event: ChangeEvent<HTMLInputElement>) => void;
  isFahrenheit: boolean;
  handleTimeChange: (event: ChangeEvent<HTMLInputElement>) => void;
  isMilitary: boolean;
  notificationPermission: string;
  askNotificationPermission: () => void;
  closeSettings: () => void;
  areNotificationsEnabled: boolean;
  handleCheckboxChange: (event: ChangeEvent<HTMLInputElement>) => void;
  currentTemp: boolean;
  handleCustomizationChange: (
    setCheckboxState: React.Dispatch<React.SetStateAction<boolean>>
  ) => (event: ChangeEvent<HTMLInputElement>) => void;
  setCurrentTemp: () => void;
  highsAndLows: boolean;
  setHighsAndLows: () => void;
  currentConditions: boolean;
  setCurrentConditions: () => void;
  nextRain: boolean;
  setNextRain: () => void;
}

interface TempProps {
  handleTempChange: (event: ChangeEvent<HTMLInputElement>) => void;
  isFahrenheit: boolean;
}

interface TimeProps {
  handleTimeChange: (event: ChangeEvent<HTMLInputElement>) => void;
  isMilitary: boolean;
}

interface NotificationProps {
  isFahrenheit: boolean;
  notificationPermission: string;
  askNotificationPermission: () => void;
  areNotificationsEnabled: boolean;
  handleCheckboxChange: (event: ChangeEvent<HTMLInputElement>) => void;
  currentTemp: boolean;
  handleCustomizationChange: (
    setCheckboxState: React.Dispatch<React.SetStateAction<boolean>>
  ) => (event: ChangeEvent<HTMLInputElement>) => void;
  setCurrentTemp: () => void;
  highsAndLows: boolean;
  setHighsAndLows: () => void;
  currentConditions: boolean;
  setCurrentConditions: () => void;
  nextRain: boolean;
  setNextRain: () => void;
}

const Settings: React.FC<SettingsProps> = ({
  handleTempChange,
  isFahrenheit,
  isMilitary,
  handleTimeChange,
  notificationPermission,
  askNotificationPermission,
  closeSettings,
  areNotificationsEnabled,
  handleCheckboxChange,
  currentTemp,
  handleCustomizationChange,
  setCurrentTemp,
  highsAndLows,
  setHighsAndLows,
  currentConditions,
  setCurrentConditions,
  nextRain,
  setNextRain,
}) => {
  return (
    <div className="settingsContainer">
      <button className="close-button" onClick={closeSettings}>
        <FaTimes />
      </button>
      <h1>Settings</h1>
      <hr />
      <NotificationSetting
        notificationPermission={notificationPermission}
        askNotificationPermission={askNotificationPermission}
        isFahrenheit={isFahrenheit}
        areNotificationsEnabled={areNotificationsEnabled}
        handleCheckboxChange={handleCheckboxChange}
        currentTemp={currentTemp}
        handleCustomizationChange={handleCustomizationChange}
        setCurrentTemp={setCurrentTemp}
        highsAndLows={highsAndLows}
        setHighsAndLows={setHighsAndLows}
        currentConditions={currentConditions}
        setCurrentConditions={setCurrentConditions}
        nextRain={nextRain}
        setNextRain={setNextRain}
      />
      <hr />
      <TemperatureSetting
        isFahrenheit={isFahrenheit}
        handleTempChange={handleTempChange}
      />
      <hr />
      <TimeSetting
        isMilitary={isMilitary}
        handleTimeChange={handleTimeChange}
      />
      <hr />

      <ColorSetting />
    </div>
  );
};

const TemperatureSetting: React.FC<TempProps> = ({
  handleTempChange,
  isFahrenheit,
}) => {
  return (
    <div className="tempSettingContainer">
      <h2 className="settingTitle">Temperature</h2>
      <form>
        <div className="options">
          <label>
            <input
              type="radio"
              name="temperature"
              value="fahrenheit"
              checked={isFahrenheit}
              onChange={handleTempChange}
            />
            Fahrenheit
          </label>
          <label>
            <input
              type="radio"
              name="temperature"
              value="celsius"
              checked={!isFahrenheit}
              onChange={handleTempChange}
            />
            Celsius
          </label>
        </div>
      </form>
    </div>
  );
};

const TimeSetting: React.FC<TimeProps> = ({ handleTimeChange, isMilitary }) => {
  return (
    <div className="timeSettingContainer">
      <h2 className="settingTitle">Time</h2>
      <form>
        <div className="options">
          <label>
            <input
              type="radio"
              name="time"
              value="regular"
              checked={!isMilitary}
              onChange={handleTimeChange}
              defaultChecked
            />
            12 hour clock
          </label>
          <label>
            <input
              type="radio"
              name="time"
              value="military"
              checked={isMilitary}
              onChange={handleTimeChange}
            />
            24 hour clock
          </label>
        </div>
      </form>
    </div>
  );
};

const NotificationSetting: React.FC<NotificationProps> = ({
  notificationPermission,
  askNotificationPermission,
  isFahrenheit,
  areNotificationsEnabled,
  handleCheckboxChange,
  currentTemp,
  handleCustomizationChange,
  setCurrentTemp,
  highsAndLows,
  setHighsAndLows,
  currentConditions,
  setCurrentConditions,
  nextRain,
  setNextRain,
}) => {
  return (
    <div className="notificationSettingContainer">
      <h2 className="settingTitle">Notifications</h2>
      <div className="options">
        <label>
          Enable Notifications:
          <input
            type="checkbox"
            checked={areNotificationsEnabled}
            onChange={handleCheckboxChange}
          />
        </label>
        <label>
          Show Current Temperature:
          <input
            type="checkbox"
            checked={currentTemp}
            onChange={handleCustomizationChange(setCurrentTemp)}
          />
        </label>
        <label>
          Show Highs and Lows:
          <input
            type="checkbox"
            checked={highsAndLows}
            onChange={handleCustomizationChange(setHighsAndLows)}
          />
        </label>
        <label>
          Show Current Conditions:
          <input
            type="checkbox"
            checked={currentConditions}
            onChange={handleCustomizationChange(setCurrentConditions)}
          />
        </label>
        <label>
          Show Next Rain:
          <input
            type="checkbox"
            checked={nextRain}
            onChange={handleCustomizationChange(setNextRain)}
          />
        </label>
      </div>
    </div>
  );
};

const ColorSetting = () => {
  return (
    <div className="colorSettingContainer">
      <h2 className="settingTitle">Theme</h2>
      <ThemeSwitcher />
    </div>
  );
};

export default Settings;
