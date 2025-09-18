// packages/web-dashboard/src/components/layout/Sidebar.jsx
import React from 'react';
import { LuLayoutDashboard, LuBellRing, LuUsers, LuSettings } from 'react-icons/lu';

const Sidebar = () => {
  const navItems = [
    { icon: <LuLayoutDashboard size={20} />, name: 'Dashboard' },
    { icon: <LuBellRing size={20} />, name: 'Alert Triage' },
    { icon: <LuUsers size={20} />, name: 'Tourist Lookup' },
    { icon: <LuSettings size={20} />, name: 'Settings' },
  ];

  return (
    <div className="flex flex-col w-64 bg-slate-800 text-slate-100 h-screen p-4">
      <div className="flex items-center mb-10">
        <div className="bg-sky-500 p-2 rounded-lg mr-3">
          {/* Placeholder for a real logo */}
          <LuLayoutDashboard size={24} /> 
        </div>
        <h1 className="text-xl font-bold">Safeyatra 2.1</h1>
      </div>
      <nav>
        <ul>
          {navItems.map((item, index) => (
            <li key={index} className={`flex items-center p-3 rounded-lg cursor-pointer mb-2 transition-colors
              ${index === 0 ? 'bg-slate-700 text-white' : 'hover:bg-slate-700'}`}>
              {item.icon}
              <span className="ml-4 font-medium">{item.name}</span>
            </li>
          ))}
        </ul>
      </nav>
      <div className="mt-auto">
        <p className="text-xs text-slate-400 text-center">
          © {new Date().getFullYear()} Safeyatra Command Center
        </p>
      </div>
    </div>
  );
};

export default Sidebar;