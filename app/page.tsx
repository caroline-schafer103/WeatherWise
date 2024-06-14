import HourlyForecast from "./HourlyForecast";

export default function Home() {

  const forecastData = [
    { weather: 'sunny', temperature: 20, time: '10:00am' },
    { weather: 'rainy', temperature: 18, time: '11:00am' },
    { weather: 'rainy', temperature: 18, time: '12:00pm' },
    { weather: 'rainy', temperature: 18, time: '1:00pm' },
    { weather: 'rainy', temperature: 18, time: '2:00pm' },
    { weather: 'rainy', temperature: 18, time: '3:00pm' },
    { weather: 'rainy', temperature: 18, time: '4:00pm' },
    { weather: 'rainy', temperature: 18, time: '5:00pm' },
    { weather: 'rainy', temperature: 18, time: '6:00pm' },
    { weather: 'rainy', temperature: 18, time: '7:00pm' },
    { weather: 'rainy', temperature: 18, time: '8:00pm' },
    { weather: 'rainy', temperature: 18, time: '9:00pm' },
    { weather: 'rainy', temperature: 18, time: '10:00pm' },
    { weather: 'rainy', temperature: 18, time: '11:00pm' },
    { weather: 'rainy', temperature: 18, time: '12:00am' },
    { weather: 'rainy', temperature: 18, time: '1:00am' },
    { weather: 'rainy', temperature: 18, time: '2:00am' },
    { weather: 'rainy', temperature: 18, time: '3:00am' },
    { weather: 'rainy', temperature: 18, time: '4:00am' },
    { weather: 'rainy', temperature: 18, time: '5:00am' },
    { weather: 'rainy', temperature: 18, time: '6:00am' },
    { weather: 'rainy', temperature: 18, time: '7:00am' },
    { weather: 'rainy', temperature: 18, time: '8:00am' },
    { weather: 'rainy', temperature: 18, time: '9:00am' },

  ];

  return (
    <main>

      <HourlyForecast
        forecastData={forecastData}
      />

      
    </main>
  );
}
