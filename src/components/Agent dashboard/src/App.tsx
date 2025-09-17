import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import PropertyListings from './components/PropertyListings';
import ScheduleVisits from './components/ScheduleVisits';
import CommunicationPanel from './components/CommunicationPanel';
import DocumentTracker from './components/DocumentTracker';
import DigitalVault from './components/DigitalVault';
import CommissionSummary from './components/CommissionSummary';
import Settings from './components/Settings';
import Analytics from './components/Analytics';
import Clients from './components/Clients';
import { PropertyProvider } from './context/PropertyContext';
import { ProfileProvider } from './context/ProfileContext';

const App: React.FC = () => {
  const [activeView, setActiveView] = useState('dashboard');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const handleSidebarToggle = (collapsed: boolean) => {
    setSidebarCollapsed(collapsed);
  };

  const renderActiveView = () => {
    switch (activeView) {
      case 'dashboard':
        return <Dashboard />;
      case 'properties':
        return <PropertyListings onScheduleVisit={() => setActiveView('visits')} />;
      case 'visits':
        return <ScheduleVisits />;
      case 'messages':
        return <CommunicationPanel />;
      case 'documents':
        return <DocumentTracker />;
      case 'digital-vault':
        return <DigitalVault />;
      case 'commissions':
        return <CommissionSummary />;
      case 'settings':
        return <Settings />;
      case 'analytics':
        return <Analytics />;
      case 'clients':
        return <Clients />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <PropertyProvider>
      <ProfileProvider>
        <div className="min-h-screen bg-gray-50">
          <Sidebar 
            collapsed={sidebarCollapsed}
            activeView={activeView}
            onViewChange={setActiveView}
            onToggle={handleSidebarToggle}
          />
          <div className={`min-h-screen bg-gray-50 transition-all duration-300 ${
            sidebarCollapsed ? 'ml-20' : 'ml-64'
          }`} style={{ marginLeft: sidebarCollapsed ? '80px' : '256px' }}>
            <Header />
            <main className="p-8">
              {renderActiveView()}
            </main>
          </div>
        </div>
      </ProfileProvider>
    </PropertyProvider>
  );
};

export default App;