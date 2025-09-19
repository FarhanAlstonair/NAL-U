import React from "react";
import { useNavigate } from "react-router-dom";
import { 
  Home, Users, Building, FileText, Shield, TrendingUp, 
  BarChart3, BookOpen, Globe, LifeBuoy, Activity, ShieldCheck,
  ChevronLeft, ChevronRight
} from "lucide-react";

interface SidebarProps {
  activeSection: string;
  setActiveSection: (section: string) => void;
  isSidebarCollapsed: boolean;
  setIsSidebarCollapsed: (collapsed: boolean) => void;
}

export function Sidebar({ activeSection, setActiveSection, isSidebarCollapsed, setIsSidebarCollapsed }: SidebarProps) {
  const navigate = useNavigate();
  
  const scrollbarHideStyle = {
    scrollbarWidth: 'none' as const,
    msOverflowStyle: 'none' as const,
    '&::-webkit-scrollbar': {
      display: 'none'
    }
  };
  const navigationItems = [
    { id: "Dashboard", label: "Dashboard Overview", icon: Home },
    { id: "UserManagement", label: "User Management", icon: Users },
    { id: "PropertyManagement", label: "Property Management", icon: Building },
    { id: "DocumentVerification", label: "Document Verification", icon: FileText },
    { id: "FinancialsPayments", label: "Financials & Payments", icon: Shield },
    { id: "CampaignsPromotions", label: "Campaigns & Promotions", icon: TrendingUp },
    { id: "ReportsAnalytics", label: "Reports & Analytics", icon: BarChart3 },
    { id: "ContentCMS", label: "Content & CMS", icon: BookOpen },
    { id: "SecurityAudit", label: "Security & Audit", icon: ShieldCheck },
    { id: "MarketAIInsights", label: "Market & AI Insights", icon: Globe },
    { id: "SupportTickets", label: "Support & Tickets", icon: LifeBuoy },
    { id: "SystemHealth", label: "System Health", icon: Activity }
  ];

  return (
    <div className={`bg-white shadow-sm border-r fixed left-0 top-0 h-screen overflow-y-auto z-50 transition-all duration-300 ${
      isSidebarCollapsed ? 'w-20' : 'w-64'
    }`}>
      <div className="p-4">
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigate('/')}>
          {!isSidebarCollapsed ? (
            <>
              <img src="/src/assets/logo.jpg" alt="NAL Logo" className="w-12 h-12 rounded-lg object-cover" />
              <div>
                <h1 className="text-lg font-bold text-gray-900">New Age Land</h1>
                <p className="text-xs text-gray-600">Admin Panel</p>
              </div>
            </>
          ) : (
            <img src="/src/assets/logo.jpg" alt="NAL Logo" className="w-12 h-12 rounded-lg object-cover mx-auto" />
          )}
        </div>
      </div>
      
      <nav className="px-2 space-y-1 pb-6 overflow-y-auto" style={{maxHeight: 'calc(100vh - 80px)', scrollbarWidth: 'none', msOverflowStyle: 'none'}}>
        {navigationItems.map((item, index) => {
          const IconComponent = item.icon;
          const isActive = activeSection === item.id;
          const isCampaignsItem = item.id === "CampaignsPromotions";
          
          return (
            <div key={item.id} className={isCampaignsItem ? "flex items-center" : ""}>
              <button
                onClick={() => setActiveSection(item.id)}
                className={`${isCampaignsItem ? 'flex-1' : 'w-full'} flex items-center px-3 py-3 text-sm font-medium rounded-lg transition-colors group relative ${
                  isActive
                    ? "bg-[#0056D2] text-white shadow-sm"
                    : "text-gray-700 hover:bg-gray-100 hover:text-[#0056D2]"
                }`}
              >
                <IconComponent className={`w-5 h-5 ${isSidebarCollapsed ? 'mx-auto' : 'mr-3'}`} />
                {!isSidebarCollapsed && (
                  <span className="whitespace-nowrap">{item.label}</span>
                )}
                {isActive && !isSidebarCollapsed && (
                  <div className="absolute right-0 top-0 bottom-0 w-1 bg-[#00BFA6] rounded-l"></div>
                )}
              </button>
              {isCampaignsItem && (
                <button
                  onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
                  className="ml-2 w-8 h-8 bg-[#0056D2] hover:bg-[#0041A3] rounded-full flex items-center justify-center transition-colors shadow-sm"
                >
                  {isSidebarCollapsed ? (
                    <ChevronRight className="w-4 h-4 text-white" />
                  ) : (
                    <ChevronLeft className="w-4 h-4 text-white" />
                  )}
                </button>
              )}
            </div>
          );
        })}
      </nav>
    </div>
  );
}