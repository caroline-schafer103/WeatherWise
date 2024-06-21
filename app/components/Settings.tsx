'use client';

<<<<<<< HEAD
import React, { useEffect, useState, createContext, useContext } from 'react';
import { ChangeEvent } from "react";
=======
import React, { useEffect, useState } from 'react';
import { WiDaySunny, WiRain } from 'react-icons/wi'; // import other icons as needed
import { ChangeEvent } from 'react';
>>>>>>> 92179bbcf28bd60019f47fde85a2d828ddf4f387
import NotifyUser from '../NotifyUser';


interface SettingsProps {
  handleTempChange: (event: ChangeEvent<HTMLInputElement>) => void;
  isFahrenheit: boolean;
  handleTimeChange: (event: ChangeEvent<HTMLInputElement>) => void;
  isMilitary: boolean;
  notificationPermission: string;
  askNotificationPermission: () => void;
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
<<<<<<< HEAD
    isFahrenheit: boolean;
    notificationPermission: string;
    askNotificationPermission: () => void; 
=======
  notificationPermission: string;
  askNotificationPermission: () => void;
>>>>>>> 92179bbcf28bd60019f47fde85a2d828ddf4f387
}

const Settings: React.FC<SettingsProps> = ({
  handleTempChange,
  isFahrenheit,
  isMilitary,
  handleTimeChange,
  notificationPermission,
  askNotificationPermission,
}) => {
  return (
    <div className="settingsContainer">
      <h1>Settings</h1>
      <hr />
      <NotificationSetting
        notificationPermission={notificationPermission}
        askNotificationPermission={askNotificationPermission}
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

<<<<<<< HEAD
const Settings: React.FC<SettingsProps> = ({ handleTempChange, isFahrenheit, isMilitary, handleTimeChange, notificationPermission, askNotificationPermission }) => {
    return (
        <div className = "settingsContainer">
            <h1>Settings</h1>
            <hr/>
            <NotificationSetting
                notificationPermission= {notificationPermission}
                askNotificationPermission={askNotificationPermission}
                isFahrenheit = {isFahrenheit}/>
            <hr/>
            <TemperatureSetting
                isFahrenheit = {isFahrenheit}
                handleTempChange = {handleTempChange}/>
            <hr/>
            <TimeSetting
                isMilitary={isMilitary}
                handleTimeChange={handleTimeChange} />
            <hr/>
=======
      <ColorSetting />
    </div>
  );
};
>>>>>>> 92179bbcf28bd60019f47fde85a2d828ddf4f387

const TemperatureSetting: React.FC<TempProps> = ({
  handleTempChange,
  isFahrenheit,
}) => {
  return (
    <div className="tempSettingContainer">
      <h2 className="settingTitle">Temperature</h2>
      <form>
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
      </form>
    </div>
  );
};

const TimeSetting: React.FC<TimeProps> = ({ handleTimeChange, isMilitary }) => {
  return (
    <div className="timeSettingContainer">
      <h2 className="settingTitle">Time</h2>
      <form>
        <label>
          <input
            type="radio"
            name="time"
            value="military"
            checked={isMilitary}
            onChange={handleTimeChange}
          />
          Military
        </label>
        <label>
          <input
            type="radio"
            name="time"
            value="regular"
            checked={!isMilitary}
            onChange={handleTimeChange}
          />
          Regular
        </label>
      </form>
    </div>
  );
};

<<<<<<< HEAD
const NotificationSetting: React.FC<NotificationProps> = ({ notificationPermission, askNotificationPermission, isFahrenheit }) => {

    const [areNotificationsEnabled, setAreNotificationsEnabled] = useState(false);
    const [currentTemp, setCurrentTemp] = useState(areNotificationsEnabled);
    const [highsAndLows, setHighsAndLows] = useState(areNotificationsEnabled);
    const [currentConditions, setCurrentConditions] = useState(areNotificationsEnabled);
    const [nextRain, setNextRain] = useState(areNotificationsEnabled);
=======
const NotificationSetting: React.FC<NotificationProps> = ({
  notificationPermission,
  askNotificationPermission,
}) => {
  const [areNotificationsEnabled, setAreNotificationsEnabled] = useState(false);
>>>>>>> 92179bbcf28bd60019f47fde85a2d828ddf4f387

  const handleCheckboxChange = () => {
    if (!areNotificationsEnabled && notificationPermission !== 'granted') {
      askNotificationPermission();
    }
    setAreNotificationsEnabled(!areNotificationsEnabled);
<<<<<<< HEAD
  }

  const handleCustomizationChange = (setCheckboxState: React.Dispatch<React.SetStateAction<boolean>>) => () => {
        setCheckboxState((prevState: boolean) => !prevState);
    }

    useEffect(() => {
        const notifyInterval = setInterval(() => {
            console.log(areNotificationsEnabled)
            if(notificationPermission === 'granted' && areNotificationsEnabled) {
                 console.log("running")
                 console.log(areNotificationsEnabled)
                NotifyUser(currentConditions, currentTemp, highsAndLows, nextRain, isFahrenheit);
            }
        }, 10000); 

        return () => clearInterval(notifyInterval); // clear interval on unmount
    }, [notificationPermission, areNotificationsEnabled, currentTemp, highsAndLows, currentConditions, nextRain, isFahrenheit]);

    return (
        <div className = "notificationSettingContainer">
            <h2 className = "settingTitle">Notifications</h2>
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
                onChange = {handleCustomizationChange(setCurrentTemp)}
                />
            </label>
            <label>
                Show Highs and Lows:
                <input
                type="checkbox"
                checked={highsAndLows}
                onChange = {handleCustomizationChange(setHighsAndLows)}
                />
            </label>
            <label>
                Show Current Conditions:
                <input
                type="checkbox"
                checked={currentConditions}
                onChange = {handleCustomizationChange(setCurrentConditions)}
                />
            </label>
            <label>
                Show Next Rain:
                <input
                type="checkbox"
                checked={nextRain}
                onChange = {handleCustomizationChange(setNextRain)}
                />
            </label>
            </div>
        );
        }
=======
    console.log(areNotificationsEnabled);
  };

  useEffect(() => {
    const notifyInterval = setInterval(() => {
      console.log(areNotificationsEnabled);
      if (notificationPermission === 'granted' && areNotificationsEnabled) {
        console.log('running');
        console.log(areNotificationsEnabled);
        NotifyUser('Thank you for enabling notifications!');
      }
    }, 10000);

    return () => clearInterval(notifyInterval); // clear interval on unmount
  }, [notificationPermission, areNotificationsEnabled]);

  return (
    <div className="notificationSettingContainer">
      <h2 className="settingTitle">Notifications</h2>
      <label>
        Enable Notifications:
        <input
          type="checkbox"
          checked={areNotificationsEnabled}
          onChange={handleCheckboxChange}
        />
      </label>
    </div>
  );
};
>>>>>>> 92179bbcf28bd60019f47fde85a2d828ddf4f387

const ColorSetting = () => {
  return (
    <div className="colorSettingContainer">
      <h2 className="settingTitle">Theme</h2>
      <form>
        <div className="option">
          <label htmlFor="darkMode">Dark Mode</label>
          <input
            type="radio"
            id="darkMode"
            name="darkMode"
            value="darkMode"
          ></input>
        </div>
        <div className="option">
          <label htmlFor="lightMode">Light Mode</label>
          <input
            type="radio"
            id="lightMode"
            name="lightMode"
            value="lightMode"
          ></input>
        </div>
      </form>
    </div>
  );
};

export default Settings;
