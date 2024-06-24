'use client';

import { getWeatherData } from './getWeatherData';

export default async function NotifyUser(
  displayCondition: boolean,
  displayCurrent: boolean,
  displayHighLow: boolean,
  displayNextRain: boolean,
  isFahrenheit: boolean,
  cityName: string
) {
  if (
    displayCondition == false &&
    displayCurrent == false &&
    displayHighLow == false &&
    displayNextRain == false &&
    isFahrenheit == false
  ) {
    return;
  }
  const data = await getWeatherData(cityName);

  let condition = '';
  let current = '';
  let high = '';
  let low = '';
  let timeOfRain = '';

  let temp = isFahrenheit ? '°F' : '°C';

  const formatData = () => {
    condition = displayCondition ? `${data.condition}\n` : '';
    current = displayCurrent ? `Current temp: ${data.current}${temp}\n` : '';
    high = displayHighLow ? `High: ${data.high}${temp} ` : '';
    low = displayHighLow ? `Low: ${data.low}${temp}\n` : '';
    timeOfRain = displayNextRain ? `Rain in ${data.timeOfRain} hours` : '';
  };

  formatData();

  let img = '';
  let icon = '';
  if (data.condition === 'sunny') {
    img =
      'https://static.vecteezy.com/system/resources/previews/022/914/576/original/sun-seamless-pattern-background-cute-sunny-yellow-summer-background-in-cute-cartoon-style-hand-drawing-sun-symbols-wallpaper-decorative-printable-paper-illustration-vector.jpg';
    icon = 'https://cdn-icons-png.flaticon.com/512/9055/9055356.png';
  } else if (data.condition === 'rain') {
    img =
      'https://img.freepik.com/free-vector/clouds-with-rainfall-background-design_1017-33595.jpg?size=626&ext=jpg&ga=GA1.1.2116175301.1718841600&semt=sph';
    icon = 'https://cdn-icons-png.flaticon.com/512/4150/4150897.png';
  } else if (data.condition === 'cloudy') {
    img =
      'https://i.pinimg.com/1200x/74/63/fa/7463fa84c6286eba4791fb3976cef412.jpg';
    icon =
      'https://static.vecteezy.com/system/resources/previews/019/080/630/original/blue-cloud-icon-png.png';
  } else if (data.condition === 'fog') {
    img =
      'https://i.pinimg.com/1200x/74/63/fa/7463fa84c6286eba4791fb3976cef412.jpg';
    icon =
      'https://files.softicons.com/download/web-icons/vector-stylish-weather-icons-by-bartosz-kaszubowski/ico/cloud.dark.fog.ico';
  } else if (data.condition === 'snow') {
    img =
      'https://previews.123rf.com/images/karpenyuk/karpenyuk1705/karpenyuk170500002/77853757-winter-doodles-hand-drawn-snowflakes-seamless-pattern-cute-simple-vector-snowflakes-for-postcard-and.jpg';
    icon = 'https://cdn-icons-png.flaticon.com/512/2411/2411815.png';
  } else if (data.condition == 'thunderstorm') {
    img =
      'https://media.istockphoto.com/id/1167186081/vector/print-grunge-thunderbolt-seamless-pattern-for-wallpaper-design-in-black-and-yellow-colors.jpg?s=612x612&w=0&k=20&c=qKlWX-OnCbHbm4hIaJ0lEc7GvFObotigr2ciqE5wi7Q=';
    icon = 'https://cdn-icons-png.flaticon.com/512/5903/5903432.png';
  }

  if (Notification.permission === 'granted') {
    navigator.serviceWorker.getRegistration().then((reg) => {
      if (reg) {
        const options = {
          body: condition + current + high + low + timeOfRain,
          vibrate: [100, 50, 100],
          data: {
            dateOfArrival: Date.now(),
            primaryKey: 1,
          },
          actions: [
            { action: 'explore', title: 'Go to the site' },
            { action: 'close', title: 'Close the notification' },
          ],
          icon: icon,
          image: img,
        };
        reg.showNotification('Weather Update from WeatherWise!', options);
      } else {
        console.log('Service Worker registration not found');
      }
    });
  }
}

//to do:
//make customizable
//make notifs work when off the site
//figure out how to schedule notifications
//make sure works with fahrenheit and celsius
