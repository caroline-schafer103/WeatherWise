"use client";

import React from 'react';
import { WiDaySunny, WiRain } from 'react-icons/wi'; // import other icons as needed
import { ChangeEvent } from "react";

interface SettingsProps {
    handleTempChange: (event: ChangeEvent<HTMLInputElement>) => void;
    isFahrenheit: boolean; 
    handleTimeChange: (event: ChangeEvent<HTMLInputElement>) => void;
    isMilitary: boolean; 
}

interface TempProps {
    handleTempChange: (event: ChangeEvent<HTMLInputElement>) => void;
    isFahrenheit: boolean; 
}

interface TimeProps {
    handleTimeChange: (event: ChangeEvent<HTMLInputElement>) => void;
    isMilitary: boolean; 
}


const Settings: React.FC<SettingsProps> = ({ handleTempChange, isFahrenheit, isMilitary, handleTimeChange }) => {
    return (
        <div className = "settingsContainer">
            <h1>Settings</h1>
            <hr/>
            <NotificationSetting/>
            <hr/>
            <TemperatureSetting
                isFahrenheit = {isFahrenheit}
                handleTempChange = {handleTempChange}/>
            <hr/>
            <TimeSetting
                isMilitary={isMilitary}
                handleTimeChange={handleTimeChange} />
            <hr/>

            <ColorSetting/>
        </div>
    )
}

const TemperatureSetting: React.FC<TempProps> = ({ handleTempChange, isFahrenheit }) => {

    
    return (
        <div className = "tempSettingContainer">
            <h2 className = "settingTitle">Temperature</h2>
            <form>
                <label>
                    <input 
                        type = "radio"
                        name="temperature"
                        value = "fahrenheit"
                        checked = {isFahrenheit}
                        onChange = {handleTempChange}
                    />
                    Fahrenheit 
                </label>
                <label>
                    <input 
                        type = "radio"
                        name="temperature"
                        value = "celsius"
                        checked = {!isFahrenheit}
                        onChange = {handleTempChange}
                    />
                    Celsius 
                </label>
            </form>
        </div>
    )
}

const TimeSetting: React.FC<TimeProps> = ({ handleTimeChange, isMilitary }) => {
    return (
        <div className = "timeSettingContainer">
            <h2 className = "settingTitle">Time</h2>
            <form>
                <label>
                    <input 
                        type = "radio"
                        name="time"
                        value = "military"
                        checked = {isMilitary}
                        onChange = {handleTimeChange}
                    />
                    Military 
                </label>
                <label>
                    <input 
                        type = "radio"
                        name="time"
                        value = "regular"
                        checked = {!isMilitary}
                        onChange = {handleTimeChange}
                    />
                    Regular 
                </label>
            </form>
        </div>
    )
}

const NotificationSetting = () => {
    return (
        <div className = "notificationSettingContainer">
            <h2 className = "settingTitle">Notifications</h2>
            <h2>stuff about notifications here</h2>
        </div>
    )
}

const ColorSetting = () => {
    return (
        <div className = "colorSettingContainer">
            <h2 className = "settingTitle">Theme</h2>
            <form>
                <div className = "option"><label htmlFor = "darkMode">Dark Mode</label>
                <input type = "radio" id = "darkMode" name = "darkMode" value = "darkMode"></input></div>
                <div className = "option"><label htmlFor = "lightMode">Light Mode</label>
                <input type = "radio" id = "lightMode" name = "lightMode" value = "lightMode"></input></div>
            </form>
        </div>
    )
}

export default Settings;
