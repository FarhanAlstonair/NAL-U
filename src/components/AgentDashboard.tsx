import React, { useState } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import Sidebar from './Agent dashboard/src/components/Sidebar';
import Header from './Agent dashboard/src/components/Header';
import Dashboard from './Agent dashboard/src/components/Dashboard';
import PropertyListings from './Agent dashboard/src/components/PropertyListings';
import ScheduleVisits from './Agent dashboard/src/components/ScheduleVisits';
import CommunicationPanel from './Agent dashboard/src/components/CommunicationPanel';
import DocumentTracker from './Agent dashboard/src/components/DocumentTracker';
import DigitalVault from './Agent dashboard/src/components/DigitalVault';
import CommissionSummary from './Agent dashboard/src/components/CommissionSummary';
import Settings from './Agent dashboard/src/components/Settings';
import Analytics from './Agent dashboard/src/components/Analytics';
import Clients from './Agent dashboard/src/components/Clients';
import { PropertyProvider } from './Agent dashboard/src/context/PropertyContext';

const AgentDashboard: React.FC = () => {
  const navigate = useNavigate();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const handleScheduleVisit = () => {
    navigate('/agent/dashboard/visits');
  };

  const handleSidebarToggle = (collapsed: boolean) => {
    setSidebarCollapsed(collapsed);
  };

  return (
    <PropertyProvider>
      <div className="min-h-screen bg-gray-50">
        <Sidebar 
          collapsed={sidebarCollapsed}
          onToggle={handleSidebarToggle}
        />
        <div className={`min-h-screen bg-gray-50 transition-all duration-300 ${
          sidebarCollapsed ? 'ml-20' : 'ml-64'
        }`} style={{ marginLeft: sidebarCollapsed ? '80px' : '256px' }}>
          <Header />
          <main className="p-8">
            <Routes>
              <Route index element={<Dashboard />} />
              <Route path="properties" element={<PropertyListings onScheduleVisit={handleScheduleVisit} />} />
              <Route path="visits" element={<ScheduleVisits />} />
              <Route path="messages" element={<CommunicationPanel />} />
              <Route path="documents" element={<DocumentTracker />} />
              <Route path="digital-vault" element={<DigitalVault />} />
              <Route path="commissions" element={<CommissionSummary />} />
              <Route path="settings" element={<Settings />} />
              <Route path="analytics" element={<Analytics />} />
              <Route path="clients" element={<Clients />} />
            </Routes>
          </main>
        </div>
      </div>
    </PropertyProvider>
  );
};

export default AgentDashboard;