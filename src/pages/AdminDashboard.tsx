import React, { useState } from 'react';
import { Header } from '../components/admin-dashboard/Header';
import { Sidebar } from '../components/admin-dashboard/Sidebar';
import { DashboardOverview } from '../components/admin-dashboard/DashboardOverview';
import { PropertyManagement } from '../components/admin-dashboard/PropertyManagement';
import { UserManagement } from '../components/admin-dashboard/UserManagement';
import { DocumentVerification } from '../components/admin-dashboard/DocumentVerification';
import { FinancialsPayments } from '../components/admin-dashboard/FinancialsPayments';
import { CampaignsPromotions } from '../components/admin-dashboard/CampaignsPromotions';
import { ReportsAnalytics } from '../components/admin-dashboard/ReportsAnalytics';
import { ContentCMS } from '../components/admin-dashboard/ContentCMS';
import { SupportTickets } from '../components/admin-dashboard/SupportTickets';
import { SystemHealth } from '../components/admin-dashboard/SystemHealth';
import { SecurityAudit } from '../components/admin-dashboard/SecurityAudit';
import { MarketAIInsights } from '../components/admin-dashboard/MarketAIInsights';

export const AdminDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState('overview');

  const renderContent = () => {
    switch (activeTab) {
      case 'overview':
        return <DashboardOverview />;
      case 'properties':
        return <PropertyManagement />;
      case 'users':
        return <UserManagement />;
      case 'documents':
        return <DocumentVerification />;
      case 'financials':
        return <FinancialsPayments />;
      case 'campaigns':
        return <CampaignsPromotions />;
      case 'reports':
        return <ReportsAnalytics />;
      case 'content':
        return <ContentCMS />;
      case 'support':
        return <SupportTickets />;
      case 'system':
        return <SystemHealth />;
      case 'security':
        return <SecurityAudit />;
      case 'market-ai':
        return <MarketAIInsights />;
      default:
        return <DashboardOverview />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <Header />
      <div className="flex">
        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
        <main className="flex-1 p-6">
          {renderContent()}
        </main>
      </div>
    </div>
  );
};