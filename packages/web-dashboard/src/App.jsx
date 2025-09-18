// packages/web-dashboard/src/App.jsx
import React, { useState } from 'react';
import Sidebar from './components/layout/Sidebar';
import Header from './components/layout/Header';
import DashboardPage from './pages/DashboardPage';
import TouristLookupModal from './components/lookup/TouristLookupModal';

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <div className="flex h-screen bg-slate-100">
        <Sidebar />
        <div className="flex-1 flex flex-col">
          <Header onSearchClick={() => setIsModalOpen(true)} />
          <main className="flex-1 overflow-y-auto">
            <DashboardPage />
          </main>
        </div>
      </div>
      
      <TouristLookupModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </>
  );
}

export default App;