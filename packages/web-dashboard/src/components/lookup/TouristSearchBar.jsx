// packages/web-dashboard/src/components/lookup/TouristSearchBar.jsx
import React from 'react';
import { LuSearch } from 'react-icons/lu';

const TouristSearchBar = ({ onSearchClick }) => {
  return (
    <div className="relative">
      <LuSearch
        size={20}
        className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
      />
      <input
        type="text"
        placeholder="Search by Tourist ID or Name..."
        className="w-72 rounded-lg border border-slate-300 bg-slate-50 py-2 pl-10 pr-4 text-sm font-medium text-slate-700 focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-500"
        onFocus={onSearchClick} // Open modal on focus for this prototype
      />
    </div>
  );
};

export default TouristSearchBar;