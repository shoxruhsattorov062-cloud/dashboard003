import React, { useState } from 'react';
import KPIDashboard1 from './components/KPIDashboard';
import KPIDashboard2 from './components/KPIDashboard2';
import KPIDashboard3 from './components/KPIDashboard3';
import KPIDashboard4 from './components/KPIDashboard4';
import { DataProvider, useData } from './contexts/DataContext';
import DataImportModal from './components/DataImportModal';
import { Upload } from 'lucide-react';

const AppContent = () => {
  const [activeDashboard, setActiveDashboard] = useState(1);
  const [isImportModalOpen, setImportModalOpen] = useState(false);

  const renderDashboard = () => {
    switch (activeDashboard) {
      case 1:
        return <KPIDashboard1 />;
      case 2:
        return <KPIDashboard2 />;
      case 3:
        return <KPIDashboard3 />;
      case 4:
        return <KPIDashboard4 />;
      default:
        return <KPIDashboard1 />;
    }
  };

  return (
    <div className="min-h-screen bg-[#0a2a3a] p-2 sm:p-4">
      {isImportModalOpen && <DataImportModal onClose={() => setImportModalOpen(false)} />}
      <nav className="flex flex-col sm:flex-row justify-between items-center mb-4 gap-4">
        <div className="bg-[#0F3E52] p-1 rounded-lg flex flex-wrap justify-center gap-2">
          <button
            onClick={() => setActiveDashboard(1)}
            aria-pressed={activeDashboard === 1}
            className={`px-4 py-2 text-sm font-medium rounded-md transition-colors duration-300 ${
              activeDashboard === 1 ? 'bg-[#15536A] text-white shadow-md' : 'text-gray-300 hover:bg-[#15536A]/50'
            }`}
          >
            Dashboard 1
          </button>
          <button
            onClick={() => setActiveDashboard(2)}
            aria-pressed={activeDashboard === 2}
            className={`px-4 py-2 text-sm font-medium rounded-md transition-colors duration-300 ${
              activeDashboard === 2 ? 'bg-[#15536A] text-white shadow-md' : 'text-gray-300 hover:bg-[#15536A]/50'
            }`}
          >
            Dashboard 2
          </button>
           <button
            onClick={() => setActiveDashboard(3)}
            aria-pressed={activeDashboard === 3}
            className={`px-4 py-2 text-sm font-medium rounded-md transition-colors duration-300 ${
              activeDashboard === 3 ? 'bg-[#15536A] text-white shadow-md' : 'text-gray-300 hover:bg-[#15536A]/50'
            }`}
          >
            Dashboard 3
          </button>
          <button
            onClick={() => setActiveDashboard(4)}
            aria-pressed={activeDashboard === 4}
            className={`px-4 py-2 text-sm font-medium rounded-md transition-colors duration-300 ${
              activeDashboard === 4 ? 'bg-[#15536A] text-white shadow-md' : 'text-gray-300 hover:bg-[#15536A]/50'
            }`}
          >
            Dashboard 4
          </button>
        </div>
        <button
          onClick={() => setImportModalOpen(true)}
          className="flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-md transition-colors duration-300 bg-cyan-600 text-white hover:bg-cyan-700 shadow-md"
        >
          <Upload className="w-4 h-4" />
          Ma'lumotlarni Import Qilish
        </button>
      </nav>
      <main>
        {renderDashboard()}
      </main>
    </div>
  )
}

function App() {
  return (
    <DataProvider>
      <AppContent />
    </DataProvider>
  );
}

export default App;