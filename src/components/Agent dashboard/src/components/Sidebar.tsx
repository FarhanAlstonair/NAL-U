import React, { useState } from 'react';
import logoImage from '../../../../assets/logo.jpg';
import { useNavigate, useLocation } from 'react-router-dom';
import { Home, Building, Users, Calendar, MessageCircle, FileText, BarChart3, Settings, Shield, TrendingUp, LogOut, ChevronLeft, ChevronRight } from 'lucide-react';

interface SidebarProps {
  collapsed?: boolean;
  activeView?: string;
  onViewChange?: (view: string) => void;
  onToggle?: (collapsed: boolean) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ collapsed = false, activeView = 'dashboard', onViewChange, onToggle }) => {
  const [isCollapsed, setIsCollapsed] = useState(collapsed);

  React.useEffect(() => {
    setIsCollapsed(collapsed);
  }, [collapsed]);

  const handleToggle = () => {
    const newState = !isCollapsed;
    setIsCollapsed(newState);
    if (onToggle) onToggle(newState);
  };
  const navigate = useNavigate();
  const location = useLocation();
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'properties', label: 'Properties', icon: Building },
    { id: 'clients', label: 'Clients', icon: Users },
    { id: 'visits', label: 'Site Visits', icon: Calendar },
    { id: 'messages', label: 'Messages', icon: MessageCircle },
    { id: 'documents', label: 'Document Tracker', icon: FileText },
    { id: 'digital-vault', label: 'Digital Vault', icon: Shield },
    { id: 'analytics', label: 'Analytics & Reports', icon: TrendingUp },
    { id: 'commissions', label: 'Commissions', icon: BarChart3 },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  const [logoError, setLogoError] = useState(false);
  const [logoIdx, setLogoIdx] = useState(0);
  const logoCandidates = ['/nal.jpg', '/Public/nal.jpg', '/nal-logo.png'];
  const currentLogo = logoCandidates[logoIdx];

  return (
    <div className={`bg-white shadow-sm border-r fixed left-0 top-0 h-screen overflow-y-auto z-[60] transition-all duration-300 ${
      isCollapsed ? 'w-20' : 'w-64'
    }`}>
      <div className="p-4">
        <div className="flex items-center gap-3">
          {!isCollapsed ? (
            <>
              <img src={logoImage} alt="NAL Logo" className="w-12 h-12 rounded-lg object-cover" />
              <div>
                <h1 className="text-lg font-bold text-gray-900">New Age Land</h1>
                <p className="text-xs text-gray-600">Agent Panel</p>
              </div>
            </>
          ) : (
            <img src={logoImage} alt="NAL Logo" className="w-12 h-12 rounded-lg object-cover mx-auto" />
          )}
        </div>
      </div>

      <nav className="px-2 space-y-1 pb-6 overflow-y-auto" style={{maxHeight: 'calc(100vh - 80px)', scrollbarWidth: 'none', msOverflowStyle: 'none'}}>
        {menuItems.map((item, index) => {
          const Icon = item.icon;
          const isActive = location.pathname === `/agent/dashboard/${item.id === 'dashboard' ? '' : item.id}` || 
                          (item.id === 'dashboard' && location.pathname === '/agent/dashboard');
          const isAnalyticsItem = item.id === 'analytics';
          
          return (
            <div key={item.id} className={isAnalyticsItem ? "flex items-center" : ""}>
              <button
                onClick={() => {
                  navigate(`/agent/dashboard/${item.id === 'dashboard' ? '' : item.id}`);
                  if (onViewChange) onViewChange(item.id);
                }}
                className={`${isAnalyticsItem ? 'flex-1' : 'w-full'} flex items-center px-4 py-4 text-sm font-medium rounded-lg transition-colors group relative ${
                  isActive
                    ? "bg-[#0056D2] text-white shadow-sm"
                    : "text-gray-700 hover:bg-gray-100 hover:text-[#0056D2]"
                }`}
              >
                <Icon className={`w-6 h-6 ${isCollapsed ? 'mx-auto' : 'mr-4'}`} />
                {!isCollapsed && (
                  <span className="whitespace-nowrap">{item.label}</span>
                )}
                {isActive && !isCollapsed && (
                  <div className="absolute right-0 top-0 bottom-0 w-1 bg-[#00BFA6] rounded-l"></div>
                )}
              </button>
              {isAnalyticsItem && !isCollapsed && (
                <button
                  onClick={handleToggle}
                  className="ml-2 w-8 h-8 bg-[#0056D2] hover:bg-[#0041A3] rounded-full flex items-center justify-center transition-colors shadow-sm"
                >
                  <ChevronLeft className="w-4 h-4 text-white" />
                </button>
              )}
            </div>
          );
        })}
        
      </nav>
      
      {/* Collapse button when sidebar is collapsed */}
      {isCollapsed && (
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2">
          <button
            onClick={handleToggle}
            className="w-12 h-8 bg-[#0056D2] hover:bg-[#0041A3] rounded-full flex items-center justify-center transition-colors shadow-lg"
          >
            <ChevronRight className="w-4 h-4 text-white" />
          </button>
        </div>
      )}

    </div>
  );
};

export default Sidebar;