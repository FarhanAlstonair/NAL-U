import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Sidebar } from "./Sidebar";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { DashboardOverview } from "./DashboardOverview";
import { PropertyManagement } from "./PropertyManagement";
import { UserManagement } from "./UserManagement";
import { DocumentVerification } from "./DocumentVerification";
import { SystemHealth } from "./SystemHealth";
import { FinancialsPayments } from "./FinancialsPayments";
import { CampaignsPromotions } from "./CampaignsPromotions";
import { ReportsAnalytics } from "./ReportsAnalytics";
import { ContentCMS } from "./ContentCMS";
import { SecurityAudit } from "./SecurityAudit";
import { MarketAIInsights } from "./MarketAIInsights";
import { SupportTickets } from "./SupportTickets";


export function AdminDashboard() {
  const [adminName, setAdminName] = useState("");
  const [activeSection, setActiveSection] = useState("Dashboard");
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const isLoggedIn = localStorage.getItem("adminLoggedIn");
    const name = localStorage.getItem("adminName");
    
    if (!isLoggedIn) {
      navigate("/admin");
      return;
    }
    
    setAdminName(name || "Admin");
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("adminLoggedIn");
    localStorage.removeItem("adminName");
    navigate("/admin");
  };

  const renderActiveSection = () => {
    console.log('Active section:', activeSection);
    switch (activeSection) {
      case "Dashboard":
        return <DashboardOverview />;
      case "PropertyManagement":
        return <PropertyManagement />;
      case "UserManagement":
        return <UserManagement />;
      case "DocumentVerification":
        return <DocumentVerification />;
      case "FinancialsPayments":
        return <FinancialsPayments />;
      case "CampaignsPromotions":
        return <CampaignsPromotions />;
      case "ReportsAnalytics":
        return <ReportsAnalytics />;
      case "ContentCMS":
        return <ContentCMS />;
      case "SecurityAudit":
        return <SecurityAudit />;
      case "MarketAIInsights":
        return <MarketAIInsights />;
      case "SupportTickets":
        return <SupportTickets />;
      case "SystemHealth":
        return <SystemHealth />;
      default:
        return <DashboardOverview />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar 
        activeSection={activeSection}
        setActiveSection={setActiveSection}
        isSidebarCollapsed={isSidebarCollapsed}
        setIsSidebarCollapsed={setIsSidebarCollapsed}
      />

      <div className={`min-h-screen bg-gray-50 transition-all duration-300 ${
        isSidebarCollapsed ? 'ml-20' : 'ml-64'
      }`} style={{ marginLeft: isSidebarCollapsed ? '80px' : '256px' }}>
        <Header adminName={adminName} onLogout={handleLogout} />

        <main className="p-8">
          {renderActiveSection()}
        </main>

        <Footer />
      </div>
    </div>
  );
}