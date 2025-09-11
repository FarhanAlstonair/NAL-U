import React, { useState } from 'react';
import logoImage from '../../../../assets/logo.jpg';
import { useNavigate, useLocation } from 'react-router-dom';
import { Home, Building, Users, Calendar, MessageCircle, FileText, BarChart3, Settings, Shield, TrendingUp, LogOut } from 'lucide-react';

interface SidebarProps {
  collapsed?: boolean;
}

const Sidebar: React.FC<SidebarProps> = ({ collapsed = false }) => {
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
    <div className={`bg-white shadow-lg h-screen fixed top-0 left-0 overflow-y-auto ${collapsed ? 'w-20 p-4' : 'w-64 p-6'}`}>
      <div className="mb-8 flex items-center justify-start">
        {collapsed ? (
          <img 
            src={logoImage}
            alt="NAL Logo" 
            className="w-10 h-10 object-contain"
          />
        ) : (
          <div className="flex items-center space-x-3">
            {/* NAL Logo */}
            <img 
              src={logoImage}
              alt="NAL Logo" 
              className="w-10 h-10 object-contain"
              onError={(e) => {
                // Fallback to NAL text if logo fails to load
                e.currentTarget.style.display = 'none';
                e.currentTarget.nextElementSibling?.classList.remove('hidden');
              }}
            />
            <div className="w-10 h-10 rounded-lg bg-[#2B256D] flex items-center justify-center hidden">
              <span className="text-white font-bold text-sm">NAL</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">NAL</h1>
              <p className="text-sm text-gray-600 font-medium">New Age Land</p>
            </div>
          </div>
        )}
      </div>

      <nav className="space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => navigate(`/agent/dashboard/${item.id === 'dashboard' ? '' : item.id}`)}
              className={`w-full flex items-center ${collapsed ? 'justify-center' : 'space-x-3'} px-4 py-3 rounded-lg transition-colors ${
                location.pathname === `/agent/dashboard/${item.id === 'dashboard' ? '' : item.id}` || 
                (item.id === 'dashboard' && location.pathname === '/agent/dashboard')
                  ? 'bg-[#0056D2] text-white'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              <Icon className="w-5 h-5" />
              {!collapsed && <span className="font-medium">{item.label}</span>}
            </button>
          );
        })}
      </nav>

      <div className="mt-8 pt-6 border-t border-gray-200">
        {!collapsed ? (
          <button 
            onClick={() => {
              if (window.confirm('Are you sure you want to logout?')) {
                localStorage.removeItem('token');
                sessionStorage.removeItem('token');
                window.location.href = 'http://localhost:3003/';
              }
            }}
            className="w-full flex items-center space-x-3 p-2 rounded-lg hover:bg-gray-100 transition-colors group"
          >
            <div className="w-10 h-10 bg-[#2B256D] rounded-full flex items-center justify-center">
              <span className="text-white font-semibold">S</span>
            </div>
            <div className="flex-1 text-left">
              <p className="font-medium text-gray-900">Suresh Kumar</p>
              <p className="text-sm text-gray-600">Real Estate Agent</p>
            </div>
            <LogOut className="w-4 h-4 text-gray-400 group-hover:text-gray-600" />
          </button>
        ) : (
          <button 
            onClick={() => {
              if (window.confirm('Are you sure you want to logout?')) {
                localStorage.removeItem('token');
                sessionStorage.removeItem('token');
                window.location.href = 'http://localhost:3003/';
              }
            }}
            className="w-full flex justify-center p-2 rounded-lg hover:bg-gray-100 transition-colors"
            title="Logout"
          >
            <div className="w-10 h-10 bg-[#2B256D] rounded-full flex items-center justify-center">
              <span className="text-white font-semibold">S</span>
            </div>
          </button>
        )}
      </div>
    </div>
  );
};

export default Sidebar;