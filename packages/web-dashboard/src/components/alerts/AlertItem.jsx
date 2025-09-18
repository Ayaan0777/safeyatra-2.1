// packages/web-dashboard/src/components/alerts/AlertItem.jsx
import React from 'react';
// Corrected import: LuCheckCircle has been removed.
import { LuSiren, LuShieldAlert, LuMapPin, LuClock } from 'react-icons/lu';

const AlertItem = ({ alert }) => {
  const priorityStyles = {
    Critical: 'border-l-red-500 bg-red-50',
    High: 'border-l-amber-500 bg-amber-50',
    Medium: 'border-l-sky-500 bg-sky-50',
  };

  const iconStyles = {
    SOS: <LuSiren className="text-red-500" size={24} />,
    Anomaly: <LuShieldAlert className="text-amber-500" size={24} />,
    'Geo-fence': <LuMapPin className="text-sky-500" size={24} />,
    System: <LuClock className="text-slate-500" size={24} />,
  };
  
  const statusStyles = {
    New: 'text-red-600 bg-red-100',
    Acknowledged: 'text-sky-600 bg-sky-100',
    Resolved: 'text-green-600 bg-green-100',
  };

  return (
    <div className={`p-3 border-l-4 ${priorityStyles[alert.priority] || 'border-l-slate-300'} rounded-r-md mb-3`}>
      <div className="flex items-start justify-between">
        <div className="flex items-start">
          <div className="mr-3">{iconStyles[alert.type]}</div>
          <div>
            <p className="font-bold text-slate-800">{alert.type} Alert</p>
            <p className="text-sm text-slate-600">{alert.touristName}</p>
          </div>
        </div>
        <span className={`px-2 py-1 text-xs font-semibold rounded-full ${statusStyles[alert.status]}`}>
          {alert.status}
        </span>
      </div>
      <p className="text-sm text-slate-500 mt-2 pl-9">{alert.details}</p>
    </div>
  );
};

export default AlertItem;