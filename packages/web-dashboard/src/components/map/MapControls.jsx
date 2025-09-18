// packages/web-dashboard/src/components/map/MapControls.jsx
import React from 'react';
import { LuThermometerSun, LuShieldAlert } from 'react-icons/lu';

const MapControls = ({ showHeatmap, setShowHeatmap, showHotspots, setShowHotspots }) => {
  return (
    <div className="absolute top-4 right-4 bg-white p-3 rounded-lg shadow-lg z-[1000] w-60">
      <h3 className="font-bold text-slate-700 mb-3 border-b pb-2">Map Layers</h3>
      <ul>
        {/* Heatmap Toggle */}
        <li className="flex items-center justify-between mb-2">
          <div className="flex items-center">
            <LuThermometerSun className="mr-2 text-amber-500" size={20} />
            <span className="text-sm font-medium text-slate-600">Tourist Heatmap</span>
          </div>
          <button
            onClick={() => setShowHeatmap(!showHeatmap)}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors
              ${showHeatmap ? 'bg-sky-600' : 'bg-gray-200'}`}
          >
            <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform
              ${showHeatmap ? 'translate-x-6' : 'translate-x-1'}`} />
          </button>
        </li>
        
        {/* Predictive Hotspots Toggle */}
        <li className="flex items-center justify-between">
          <div className="flex items-center">
            <LuShieldAlert className="mr-2 text-red-500" size={20} />
            <span className="text-sm font-medium text-slate-600">Risk Hotspots</span>
          </div>
          <button
            onClick={() => setShowHotspots(!showHotspots)}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors
              ${showHotspots ? 'bg-sky-600' : 'bg-gray-200'}`}
          >
            <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform
              ${showHotspots ? 'translate-x-6' : 'translate-x-1'}`} />
          </button>
        </li>
      </ul>
    </div>
  );
};

export default MapControls;