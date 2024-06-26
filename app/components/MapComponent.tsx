'use client';
import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

const MapComponent: React.FC = () => {
  const mapRef = useRef<HTMLDivElement>(null);
  let mapRefInstance = useRef<L.Map | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined' || !mapRef.current) {
      // This check ensures the code runs only on the client side and if mapRef is available
      return;
    }

    if (mapRefInstance.current) {
      // Map already initialized, bail out
      return;
    }

    let DefaultIcon = L.icon({
      iconUrl:
        'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
      shadowUrl:
        'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
      iconSize: [25, 41],
      iconAnchor: [12, 41],
      shadowAnchor: [4, 62],
      popupAnchor: [1, -34],
    });

    L.Marker.prototype.options.icon = DefaultIcon;

    const key = 'exKn5nnmEZ4jRllwhRqo';
    const map = L.map(mapRef.current).setView([40.7128, -74.006], 14); // New York City
    mapRefInstance.current = map;

    L.tileLayer(
      `https://api.maptiler.com/maps/streets-v2/{z}/{x}/{y}.png?key=${key}`,
      {
        tileSize: 512,
        zoomOffset: -1,
        minZoom: 1,
        attribution:
          '\u003ca href="https://www.maptiler.com/copyright/" target="_blank"\u003e\u0026copy; MapTiler\u003c/a\u003e \u003ca href="https://www.openstreetmap.org/copyright" target="_blank"\u003e\u0026copy; OpenStreetMap contributors\u003c/a\u003e',
        crossOrigin: true,
      }
    ).addTo(map);

    const getWeatherInfo = async (lat: number, lng: number) => {
      const url1 = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lng}&appid=9b8505bdc49bc9746c25796f9f06ef67&units=imperial`;
      const weatherResponse = await fetch(url1);
      const weatherJson = await weatherResponse.json();
      const temp = weatherJson.main.temp;
      const windSpeed = weatherJson.wind.speed;
      const humidity = weatherJson.main.humidity;
      const cloudiness = weatherJson.clouds.all;
      return {
        temperature: Math.round(temp),
        windSpeed: Math.round(windSpeed),
        humidity: humidity,
        cloudiness: cloudiness,
      };
    };

    // Add a click event listener to the map
    map.on('click', async function (event) {
      // Get the latitude and longitude from the event
      const lat = event.latlng.lat;
      const lng = event.latlng.lng;

      const weather = await getWeatherInfo(lat, lng);
      const temp = weather.temperature;
      const tempC = Math.round(((temp - 32) * 5) / 9);
      const windSpeed = weather.windSpeed;
      const humidity = weather.humidity;
      // const cloudiness = weather.cloudiness;

      // Create a new marker and add it to the map
      const marker = L.marker([lat, lng]).addTo(map);

      // Show the coordinates and temperature in a popup
      marker
        .bindPopup(
          `Latitude: ${lat.toFixed(4)}<br>Longitude: ${lng.toFixed(4)}<br>Temperature: ${temp}°F/${tempC}°C<br>Wind Speed: ${windSpeed} mph<br> Humidity: ${humidity}%`
        )
        .openPopup();

      // Add a click event listener to the marker to remove it when clicked
      marker.on('click', function () {
        map.removeLayer(marker);
      });
    });

    // Clean up on unmount
    return () => {
      if (mapRefInstance.current) {
        mapRefInstance.current.remove();
        mapRefInstance.current = null;
      }
    };
  }, []);

  return <div ref={mapRef} style={{ height: '500px', width: '100%' }} />;
};

export default MapComponent;
