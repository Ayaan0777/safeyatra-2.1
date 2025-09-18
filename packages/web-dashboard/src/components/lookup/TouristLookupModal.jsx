// packages/web-dashboard/src/components/lookup/TouristLookupModal.jsx
import React from 'react';
import { LuX, LuUser, LuMapPin, LuCalendar, LuShieldCheck } from 'react-icons/lu';
// Correctly import the entire JSON file
import touristsData from '../../data/mockTouristData.json';

const TouristLookupModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  // Use the imported data. We'll still display the first tourist for this prototype.
  const tourist = touristsData[0]; 

  return (
    // Backdrop
    <div
      onClick={onClose}
      className="fixed inset-0 z-40 flex items-center justify-center bg-black bg-opacity-50 transition-opacity"
    >
      {/* Modal Panel */}
      <div
        onClick={(e) => e.stopPropagation()} // Prevent closing when clicking inside
        className="relative w-full max-w-lg rounded-lg bg-white p-6 shadow-xl"
      >
        <button
          onClick={onClose}
          className="absolute right-4 top-4 text-slate-400 hover:text-slate-700"
        >
          <LuX size={24} />
        </button>

        <div className="flex items-center border-b pb-4">
          <LuUser className="mr-4 text-sky-500" size={32} />
          <div>
            <h2 className="text-xl font-bold text-slate-800">{tourist.name}</h2>
            <p className="text-sm font-medium text-slate-500">Digital ID: {tourist.id}</p>
          </div>
        </div>

        <div className="mt-6 space-y-4">
          <div className="flex items-start">
            <LuShieldCheck size={20} className="mr-4 mt-1 text-slate-500" />
            <div>
              <p className="font-semibold text-slate-700">Live Safety Score (TSS)</p>
              <p className="text-2xl font-bold text-green-600">{tourist.tss}</p>
            </div>
          </div>
          <div className="flex items-start">
            <LuMapPin size={20} className="mr-4 mt-1 text-slate-500" />
            <div>
              <p className="font-semibold text-slate-700">Last Known Location</p>
              <p className="text-slate-600">Mall Road, Manali</p>
            </div>
          </div>
          <div className="flex items-start">
            <LuCalendar size={20} className="mr-4 mt-1 text-slate-500" />
            <div>
              <p className="font-semibold text-slate-700">Itinerary Dates</p>
              <p className="text-slate-600">Sep 18, 2025 - Sep 28, 2025</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TouristLookupModal;