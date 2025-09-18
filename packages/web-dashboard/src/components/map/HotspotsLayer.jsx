// packages/web-dashboard/src/components/map/HotspotsLayer.jsx
import React from 'react';
import { Circle, Popup } from 'react-leaflet';

const predictiveHotspots = [
  {
    id: 'hotspot-1',
    center: [32.35, 77.16], // Near Rohtang approach
    radius: 500, // in meters
    risk: 'High',
    reason: 'Predicted flash flood risk due to upstream rainfall.',
  },
  {
    id: 'hotspot-2',
    center: [32.245, 77.175], // Crowded temple area
    radius: 300,
    risk: 'Moderate',
    reason: 'Abnormal crowd density detected.',
  }
];

const HotspotsLayer = () => {
  const highRiskOptions = { color: 'red', fillColor: 'red', fillOpacity: 0.2 };

  return (
    <>
      {predictiveHotspots.map(hotspot => (
        <Circle key={hotspot.id} center={hotspot.center} pathOptions={highRiskOptions} radius={hotspot.radius}>
          <Popup>
            <div className="font-sans">
              <h3 className="font-bold text-base mb-1 text-red-600">Predictive Hotspot</h3>
              <p><strong>Risk Level:</strong> {hotspot.risk}</p>
              <p><strong>Reason:</strong> {hotspot.reason}</p>
            </div>
          </Popup>
        </Circle>
      ))}
    </>
  );
};

export default HotspotsLayer;