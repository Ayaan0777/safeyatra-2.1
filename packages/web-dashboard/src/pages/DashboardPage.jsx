// packages/web-dashboard/src/pages/DashboardPage.jsx
import React from 'react';
import MapView from '../components/map/MapView';
import AlertTriagePanel from '../components/alerts/AlertTriagePanel';

const DashboardPage = () => {
  return (
    // We remove padding from the parent and let each child handle its own
    <div className="h-full flex flex-row">
      {/* Map takes up the remaining space */}
      <div className="flex-grow h-full">
        <MapView />
      </div>

      {/* Alert Panel has a fixed width */}
      <AlertTriagePanel />
    </div>
  );
};

export default DashboardPage;