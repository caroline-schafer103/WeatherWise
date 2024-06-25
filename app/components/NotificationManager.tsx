import React, { useEffect, useState, ChangeEvent } from 'react';
import NotifyUser from '../NotifyUser';

interface NotificationManagerProsp {
    areNotificationsEnabled: boolean;
    notificationPermission: string;
    currentConditions: boolean;
    currentTemp: boolean;
    highsAndLows: boolean;
    nextRain: boolean;
    isFahrenheit: boolean;
    cityName: string;
}

const NotificationManager: React.FC<NotificationManagerProsp> = ({
    areNotificationsEnabled,
    notificationPermission,
    currentConditions,
    currentTemp, 
    highsAndLows,
    nextRain,
    isFahrenheit,
    cityName
}) => {
    useEffect(() => {
        const notifyInterval = setInterval(() => {
          if (notificationPermission === 'granted' && areNotificationsEnabled) {
            NotifyUser(
              currentConditions,
              currentTemp,
              highsAndLows,
              nextRain,
              isFahrenheit,
              cityName
            );
          }
        }, 10000);
    
        return () => clearInterval(notifyInterval); // clear interval on unmount
      }, [
        notificationPermission,
        areNotificationsEnabled,
        currentTemp,
        highsAndLows,
        currentConditions,
        nextRain,
        isFahrenheit,
      ]);
      
    return (
        <div></div>
    )
}

export default NotificationManager