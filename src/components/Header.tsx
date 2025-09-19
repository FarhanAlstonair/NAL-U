import { Button } from "./ui/button";
import { User, ChevronDown, Crown, Check, Heart, Eye, Bookmark, FileText, Settings, LogOut } from "lucide-react";
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import logo from "../assets/logo.jpg";

interface User {
  fullName?: string;
  email?: string;
}

export function Header() {
  const [showPremiumDropdown, setShowPremiumDropdown] = useState(false);
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);

  // Check actual login status
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const token = localStorage.getItem('token');
  const adminLoggedIn = localStorage.getItem('adminLoggedIn');
  const adminName = localStorage.getItem('adminName');
  
  const isLoggedIn = token || adminLoggedIn;
  
  const getDashboardPath = () => {
    if (adminLoggedIn) return '/admin/dashboard';
    if (user.role === 'buyer') return '/buyer/dashboard';
    if (user.role === 'seller') return '/seller/dashboard';
    if (user.role === 'agent') return '/agent/dashboard';
    return '/login';
  };
  
  const getUserDisplayName = () => {
    if (adminLoggedIn) return adminName || 'Admin';
    return user.first_name || user.name || 'User';
  };
  
  const getUserRole = () => {
    if (adminLoggedIn) return 'Admin';
    return user.role || 'User';
  };
  
  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    localStorage.removeItem('adminLoggedIn');
    localStorage.removeItem('adminName');
    window.location.href = '/';
  };
  const location = useLocation();

  const handleSamePageClick = (path: string) => {
    if (location.pathname === path) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <header className="bg-white shadow-sm border-b border-gray-100 sticky top-0 z-50">
      <div className="w-full px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link to="/" className="flex items-center" onClick={() => handleSamePageClick('/')}>
              <img src={logo} alt="NAL India" className="w-12 h-12 rounded-lg object-contain" />
              <span className="ml-2 text-xl font-bold text-gray-900">NAL India</span>
            </Link>
          </div>

          {/* Navigation Menu */}
          <nav className="flex items-center space-x-8 sm:space-x-8 lg:space-x-16">
            <Link
              to="/properties"
              className="text-gray-700 hover:text-[#0056D2] px-3 py-2 text-sm font-medium transition-colors"
              onClick={() => handleSamePageClick('/properties')}
            >
              Properties
            </Link>
            <Link
              to="/about"
              className="text-gray-700 hover:text-[#0056D2] px-3 py-2 text-sm font-medium transition-colors"
              onClick={() => handleSamePageClick('/about')}
            >
              About Us
            </Link>
            <Link
              to="/contact"
              className="text-gray-700 hover:text-[#0056D2] px-3 py-2 text-sm font-medium transition-colors"
              onClick={() => handleSamePageClick('/contact')}
            >
              Contact Us
            </Link>
            <div className="relative">
              <button
                onMouseEnter={() => setShowPremiumDropdown(true)}
                onMouseLeave={() => setShowPremiumDropdown(false)}
                className="flex items-center text-gray-700 hover:text-[#0056D2] px-3 py-2 text-sm font-medium transition-colors"
              >
                NAL Premium
                <ChevronDown className="w-4 h-4 ml-1" />
              </button>
              
              {showPremiumDropdown && (
                <div 
                  className="absolute top-full left-0 mt-1 w-72 bg-white border border-gray-200 rounded-lg shadow-lg z-50"
                  onMouseEnter={() => setShowPremiumDropdown(true)}
                  onMouseLeave={() => setShowPremiumDropdown(false)}
                >
                  <div className="p-4">
                    <div className="flex items-center gap-2 mb-3">
                      <Crown className="w-5 h-5 text-yellow-500" />
                      <h3 className="text-base font-bold text-gray-900">NAL Premium</h3>
                    </div>
                    <p className="text-xs text-gray-600 mb-3">Pay Zero Commission | Save Time & Money</p>
                    
                    <div className="grid grid-cols-2 gap-2 mb-3">
                      <div className="flex items-center gap-1">
                        <Check className="w-3 h-3 text-green-500" />
                        <span className="text-xs text-gray-700">Contact 30 Owners</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Check className="w-3 h-3 text-green-500" />
                        <span className="text-xs text-gray-700">Premium Properties</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Check className="w-3 h-3 text-green-500" />
                        <span className="text-xs text-gray-700">Priority Support</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Check className="w-3 h-3 text-green-500" />
                        <span className="text-xs text-gray-700">Advanced Filters</span>
                      </div>
                    </div>
                    
                    <Link to="/premium">
                      <Button className="w-full bg-[#0056D2] hover:bg-[#0056D2]/90 text-white text-sm h-8">
                        Join Now
                      </Button>
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </nav>

          {/* Right side buttons */}
          <div className="flex items-center space-x-4">
            <Link to="/list-property">
              <Button size="sm" className="bg-[#0056D2] hover:bg-[#0056D2]/90 text-white">
                Post Property
              </Button>
            </Link>
            {!isLoggedIn ? (
              <Link to="/login">
                <Button variant="ghost" size="sm">
                  <User className="w-4 h-4 mr-2" />
                  Login
                </Button>
              </Link>
            ) : (
              <div className="relative">
                <button
                  onMouseEnter={() => setShowProfileDropdown(true)}
                  onMouseLeave={() => setShowProfileDropdown(false)}
                  className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <div className="w-8 h-8 bg-[#0056D2] rounded-full flex items-center justify-center">
                    <span className="text-white text-sm font-medium">{getUserDisplayName().charAt(0).toUpperCase()}</span>
                  </div>
                  <span className="text-sm font-medium text-gray-700">{getUserDisplayName()}</span>
                  <ChevronDown className="w-4 h-4 text-gray-500" />
                </button>
                
                {showProfileDropdown && (
                  <div 
                    className="absolute top-full right-0 mt-1 w-64 bg-white border border-gray-200 rounded-lg shadow-lg z-50"
                    onMouseEnter={() => setShowProfileDropdown(true)}
                    onMouseLeave={() => setShowProfileDropdown(false)}
                  >
                    <div className="p-4 border-b border-gray-100">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-[#0056D2] rounded-full flex items-center justify-center">
                          <span className="text-white font-medium">{getUserDisplayName().charAt(0).toUpperCase()}</span>
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-900">{getUserDisplayName()}</h3>
                          <p className="text-sm text-gray-500">{getUserRole()} Account</p>
                        </div>
                      </div>
                    </div>
                    
                    <div className="p-2">
                      <a href={getDashboardPath()} className="flex items-center gap-3 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-md transition-colors">
                        <User className="w-4 h-4" />
                        Go to {getUserRole()} Dashboard
                      </a>
                      <div className="border-t border-gray-100 mt-2 pt-2">
                        <button 
                          type="button"
                          onClick={handleLogout}
                          className="w-full flex items-center gap-3 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-md transition-colors"
                        >
                          <LogOut className="w-4 h-4" />
                          Logout
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

    </header>
  );
}