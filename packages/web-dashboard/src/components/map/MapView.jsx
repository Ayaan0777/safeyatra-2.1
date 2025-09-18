// packages/web-dashboard/src/components/map/MapView.jsx
import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { HeatmapLayer } from 'react-leaflet-heatmap-layer-v3';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import axios from 'axios';

import MapControls from './MapControls';
import HotspotsLayer from './HotspotsLayer';
// We no longer import mock data from here

// --- Custom Icon Logic (no changes) ---
const getIcon = (tss) => {
  const color = tss > 70 ? '#28A745' : tss > 40 ? '#FFC107' : '#DC3545';
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="32" height="32"><path fill="${color}" d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/><circle cx="12" cy="9.5" r="2.5" fill="white"/></svg>`;
  return new L.Icon({
    iconUrl: `data:image/svg+xml;base64,${btoa(svg)}`,
    iconSize: [32, 32],
    iconAnchor: [16, 32],
    popupAnchor: [0, -32],
  });
};

const API_URL = "http://127.0.0.1:8000";

const MapView = () => {
  const [showHeatmap, setShowHeatmap] = useState(false);
  const [showHotspots, setShowHotspots] = useState(true);
  const [tourists, setTourists] = useState([]);

  useEffect(() => {
    const fetchTourists = async () => {
      try {
        const response = await axios.get(`${API_URL}/api/tourists`);
        setTourists(response.data);
      } catch (error) {
        console.error("Failed to fetch tourist data:", error);
      }
    };
    fetchTourists();
  }, []);

  const position = [32.27, 77.18];
  const heatmapData = tourists.map(t => [t.location.lat, t.location.lng, 0.8]);

  return (
    <div className="relative h-full w-full">
      <MapControls 
        showHeatmap={showHeatmap} setShowHeatmap={setShowHeatmap}
        showHotspots={showHotspots} setShowHotspots={setShowHotspots}
      />
      <MapContainer center={position} zoom={12} className="h-full w-full">
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'/>
        
        {showHeatmap && (
          <HeatmapLayer points={heatmapData} longitudeExtractor={m => m[1]} latitudeExtractor={m => m[0]} intensityExtractor={m => parseFloat(m[2])} radius={25}/>
        )}
        {showHotspots && <HotspotsLayer />}
        
        {tourists.map(tourist => (
          <Marker key={tourist.id} position={[tourist.location.lat, tourist.location.lng]} icon={getIcon(tourist.tss)}>
            <Popup>
              <div className="font-sans">
                <h3 className="font-bold text-base mb-1">{tourist.name}</h3>
                <p><strong>Safety Score (TSS):</strong> {tourist.tss}</p>
                <p><strong>Status:</strong> {tourist.status}</p>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
};

export default MapView;