'use client';
import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

const MapComponent: React.FC = () => {
  const mapRef = useRef<HTMLDivElement>(null);
  let map: L.Map | null = null;

  useEffect(() => {
    if (!mapRef.current) {
      // map container not mounted yet, bail out
      return;
    }

    if (map) {
      // map already initialized, bail out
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
    map = L.map(mapRef.current).setView([40.7128, -74.006], 14); // New York City

    L.tileLayer(
      `https://api.maptiler.com/maps/streets-v2/{z}/{x}/{y}.png?key=${key}`,
      {
        //style URL
        tileSize: 512,
        zoomOffset: -1,
        minZoom: 1,
        attribution:
          '\u003ca href="https://www.maptiler.com/copyright/" target="_blank"\u003e\u0026copy; MapTiler\u003c/a\u003e \u003ca href="https://www.openstreetmap.org/copyright" target="_blank"\u003e\u0026copy; OpenStreetMap contributors\u003c/a\u003e',
        crossOrigin: true,
      }
    ).addTo(map);

    // Add a click event listener to the map
    map.on('click', function (event) {
      // Get the latitude and longitude from the event
      const lat = event.latlng.lat;
      const lng = event.latlng.lng;

      // Create a new marker and add it to the map
      const marker = L.marker([lat, lng]).addTo(map!);

      // Show the coordinates in a popup
      marker.bindPopup(`Latitude: ${lat}<br>Longitude: ${lng}`).openPopup();

      // Add a click event listener to the marker to remove it when clicked
      marker.on('click', function () {
        map!.removeLayer(marker);
      });
    });

    // Clean up on unmount
    return () => {
      if (map) {
        map.remove();
        map = null;
      }
    };
  }, []);

  return <div ref={mapRef} style={{ height: '500px', width: '500px' }} />;
};

export default MapComponent;
