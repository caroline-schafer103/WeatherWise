"use client";

import React from 'react';
import { WiDaySunny, WiRain } from 'react-icons/wi'; // import other icons as needed
import { ChangeEvent } from "react";

interface SettingsProps {
    handleTempChange: (event: ChangeEvent<HTMLInputElement>) => void;
    isFahrenheit: boolean; 
}


const Settings: React.FC<SettingsProps> = ({ handleTempChange, isFahrenheit }) => {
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
            <TimeSetting/>
            <hr/>

            <ColorSetting/>
        </div>
    )
}

const TemperatureSetting: React.FC<SettingsProps> = ({ handleTempChange, isFahrenheit }) => {

    

    return (
        <div className = "tempSettingContainer">
            <h2 className = "settingTitle">Temperature</h2>
            <form>
                <label>
                    <input 
                        type = "radio"
                        value = "fahrenheit"
                        checked = {isFahrenheit}
                        onChange = {handleTempChange}
                    />
                    Fahrenheit 
                </label>
                <label>
                    <input 
                        type = "radio"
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

const TimeSetting = () => {
    return (
        <div className = "timeSettingContainer">
            <h2 className = "settingTitle">Time</h2>
            <form>
                <div className = "option"><label htmlFor = "military">Military</label>
                <input type = "radio" id = "military" name = "military" value = "Military"></input></div>
                <div className = "option"><label htmlFor = "regular">Regular</label>
                <input type = "radio" id = "regular" name = "regular" value = "Regular"></input></div>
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
