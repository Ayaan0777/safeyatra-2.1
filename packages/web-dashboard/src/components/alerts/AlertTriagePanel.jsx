// packages/web-dashboard/src/components/alerts/AlertTriagePanel.jsx
import React, { useState, useEffect } from 'react';
import { LuBellRing } from 'react-icons/lu';
import axios from 'axios';
import AlertItem from './AlertItem';
// We no longer import mock data from here

const API_URL = "http://127.0.0.1:8000";

const AlertTriagePanel = () => {
  const [alerts, setAlerts] = useState([]);

  useEffect(() => {
    const fetchAlerts = async () => {
      try {
        const response = await axios.get(`${API_URL}/api/alerts`);
        setAlerts(response.data);
      } catch (error) {
        console.error("Failed to fetch alert data:", error);
      }
    };
    fetchAlerts();
  }, []);

  const newAlertCount = alerts.filter(a => a.status === 'New').length;

  return (
    <div className="w-96 bg-white flex flex-col shadow-lg border-l border-slate-200">
      <div className="p-4 border-b border-slate-200 flex items-center justify-between">
        <div className="flex items-center">
          <LuBellRing className="text-slate-600 mr-3" size={24}/>
          <h2 className="text-xl font-bold text-slate-800">Alert Triage</h2>
        </div>
        {newAlertCount > 0 && (
          <span className="bg-red-500 text-white text-xs font-bold rounded-full h-6 w-6 flex items-center justify-center">
            {newAlertCount}
          </span>
        )}
      </div>
      <div className="flex-1 p-4 overflow-y-auto">
        {alerts.map(alert => (
          <AlertItem key={alert.id} alert={alert} />
        ))}
      </div>
    </div>
  );
};

export default AlertTriagePanel;