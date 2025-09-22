import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { BuyerSidebar } from "./BuyerSidebar";
import { BuyerHeader } from "./BuyerHeader";
import { DashboardOverview } from "./DashboardOverview";
import { WishlistManagement } from "./WishlistManagement";
import { SearchHistory } from "./SearchHistory";
import { InquiryManagement } from "./InquiryManagement";
import { ScheduledVisits } from "./ScheduledVisits";
import { PropertyComparison } from "./PropertyComparison";
import { ProfileSettings } from "./ProfileSettings";
import { SupportCenter } from "./SupportCenter";

export function BuyerDashboard() {
  const [buyerName, setBuyerName] = useState("");
  const [activeSection, setActiveSection] = useState("Dashboard");
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    const token = localStorage.getItem('token');
    
    if (!token) {
      navigate("/login");
      return;
    }
    
    setBuyerName(user.first_name || "Buyer");
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/');
  };

  const renderActiveSection = () => {
    switch (activeSection) {
      case "Dashboard":
        return <DashboardOverview />;
      case "Wishlist":
        return <WishlistManagement />;
      case "SearchHistory":
        return <SearchHistory />;
      case "Inquiries":
        return <InquiryManagement />;
      case "Visits":
        return <ScheduledVisits />;
      case "Comparison":
        return <PropertyComparison />;
      case "Profile":
        return <ProfileSettings />;
      case "Support":
        return <SupportCenter />;
      default:
        return <DashboardOverview />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <BuyerSidebar 
        activeSection={activeSection}
        setActiveSection={setActiveSection}
        isSidebarCollapsed={isSidebarCollapsed}
        setIsSidebarCollapsed={setIsSidebarCollapsed}
      />

      <div className={`min-h-screen bg-gray-50 transition-all duration-300 ${
        isSidebarCollapsed ? 'ml-20' : 'ml-64'
      }`} style={{ marginLeft: isSidebarCollapsed ? '80px' : '256px' }}>
        <BuyerHeader buyerName={buyerName} onLogout={handleLogout} />

        <main className="p-8">
          {renderActiveSection()}
        </main>
      </div>
    </div>
  );
}