import React from "react";
import { useNavigate } from "react-router-dom";
import { 
  Home, Heart, History, MessageSquare, Calendar, 
  GitCompare, User, LifeBuoy, ChevronLeft, ChevronRight
} from "lucide-react";

interface BuyerSidebarProps {
  activeSection: string;
  setActiveSection: (section: string) => void;
  isSidebarCollapsed: boolean;
  setIsSidebarCollapsed: (collapsed: boolean) => void;
}

export function BuyerSidebar({ activeSection, setActiveSection, isSidebarCollapsed, setIsSidebarCollapsed }: BuyerSidebarProps) {
  const navigate = useNavigate();
  
  const navigationItems = [
    { id: "Dashboard", label: "Dashboard Overview", icon: Home },
    { id: "Wishlist", label: "Wishlist/Favorites", icon: Heart },
    { id: "SearchHistory", label: "Search History", icon: History },
    { id: "Inquiries", label: "Inquiry Management", icon: MessageSquare },
    { id: "Visits", label: "Scheduled Visits", icon: Calendar },
    { id: "Comparison", label: "Property Comparison", icon: GitCompare },
    { id: "Profile", label: "Profile Settings", icon: User },
    { id: "Support", label: "Support Center", icon: LifeBuoy }
  ];

  return (
    <div className={`bg-white shadow-sm border-r fixed left-0 top-0 h-full min-h-screen z-50 transition-all duration-300 flex flex-col ${
      isSidebarCollapsed ? 'w-20' : 'w-64'
    }`}>
      <div className="p-4">
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigate('/')}>
          {!isSidebarCollapsed ? (
            <>
              <img src="/src/assets/logo.jpg" alt="NAL Logo" className="w-12 h-12 rounded-lg object-cover" />
              <div>
                <h1 className="text-lg font-bold text-gray-900">New Age Land</h1>
                <p className="text-xs text-gray-600">Buyer Panel</p>
              </div>
            </>
          ) : (
            <img src="/src/assets/logo.jpg" alt="NAL Logo" className="w-12 h-12 rounded-lg object-cover mx-auto" />
          )}
        </div>
      </div>
      
      <nav className="px-2 flex-1 overflow-y-auto" style={{scrollbarWidth: 'none', msOverflowStyle: 'none'}}>
        <div className="space-y-1">
        {navigationItems.map((item, index) => {
          const IconComponent = item.icon;
          const isActive = activeSection === item.id;
          const isComparisonItem = item.id === "Comparison";
          
          return (
            <div key={item.id} className={isComparisonItem ? "flex items-center" : ""}>
              <button
                onClick={() => setActiveSection(item.id)}
                className={`${isComparisonItem ? 'flex-1' : 'w-full'} flex items-center px-3 py-4 text-sm font-medium rounded-lg transition-colors group relative ${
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
              {isComparisonItem && (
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
        </div>
      </nav>
    </div>
  );
}