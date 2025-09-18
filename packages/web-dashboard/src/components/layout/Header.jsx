import React from 'react';
import { LuSearch, LuBell, LuUser } from 'react-icons/lu';

const Header = () => {
  return (
    <header className="bg-white shadow-sm p-4 flex justify-between items-center">
      <div>
        <h2 className="text-2xl font-bold text-slate-800">Situational Awareness Dashboard</h2>
        <p className="text-sm text-slate-500">Real-time overview of tourist safety in the region.</p>
      </div>
      <div className="flex items-center space-x-6">
        <LuSearch size={22} className="text-slate-500 cursor-pointer hover:text-slate-800" />
        <LuBell size={22} className="text-slate-500 cursor-pointer hover:text-slate-800" />
        <div className="flex items-center space-x-2">
            <LuUser size={28} className="text-slate-500" />
            <span className="font-medium text-slate-700">Inspector Singh</span>
        </div>
      </div>
    </header>
  );
};

export default Header;
