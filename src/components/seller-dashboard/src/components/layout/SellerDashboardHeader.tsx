import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Bell, User, Settings, LogOut, Eye } from "lucide-react";

export function SellerDashboardHeader() {
  const [notifications] = useState([
    { id: 1, message: "New property inquiry received", time: "2 min ago" },
    { id: 2, message: "Your property valuation is ready", time: "1 hour ago" },
    { id: 3, message: "Property listing approved", time: "3 hours ago" },
    { id: 4, message: "New message from buyer", time: "5 hours ago" },
    { id: 5, message: "Document verification complete", time: "1 day ago" },
  ]);

  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const [showAllNotifications, setShowAllNotifications] = useState(false);
  const navigate = useNavigate();

  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  const handleLogout = () => {
    navigate("/");
  };

  const goToSettings = () => {
    navigate("/seller/dashboard/settings");
  };

  const toggleNotifications = () => {
    setIsNotificationOpen(!isNotificationOpen);
    setShowAllNotifications(false);
  };

  const visibleNotifications = showAllNotifications ? notifications : notifications.slice(0, 3);
  const hasMoreNotifications = notifications.length > 3;

  return (
    <header className="sticky top-0 z-50 bg-card border-b border-border px-4 py-3 flex items-center justify-between gap-8 pr-6">
      <div className="flex items-center gap-4">
        <h1 className="text-lg font-semibold text-foreground">Seller Dashboard</h1>
      </div>

      <div className="flex items-center gap-6">
        {/* Notification Icon */}
        <div className="relative">
          <button
            onClick={toggleNotifications}
            className="relative focus:outline-none"
            aria-label="Notifications"
          >
            <Bell className="w-6 h-6 cursor-pointer text-foreground" />
            {notifications.length > 0 && (
              <span className="absolute -top-1 -right-1 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-red-100 bg-red-600 rounded-full">
                {notifications.length}
              </span>
            )}
          </button>
          {isNotificationOpen && (
            <div className="absolute right-0 mt-2 w-80 bg-white border border-gray-200 rounded-lg shadow-lg z-60">
              <div className="p-4 border-b border-gray-200">
                <h3 className="font-semibold text-gray-900">Notifications</h3>
              </div>
              <div className="max-h-64 overflow-y-auto">
                {visibleNotifications.map((notification) => (
                  <div key={notification.id} className="p-3 border-b border-gray-100 hover:bg-gray-50">
                    <p className="text-sm text-gray-800">{notification.message}</p>
                    <p className="text-xs text-gray-500 mt-1">{notification.time}</p>
                  </div>
                ))}
              </div>
              {hasMoreNotifications && !showAllNotifications && (
                <div className="p-3 border-t border-gray-200">
                  <button
                    onClick={() => setShowAllNotifications(true)}
                    className="flex items-center gap-2 text-sm text-blue-600 hover:text-blue-800 w-full"
                  >
                    <Eye className="w-4 h-4" />
                    View All ({notifications.length - 3} more)
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Profile Dropdown */}
        <div className="relative">
          <button
            onClick={toggleDropdown}
            className="flex items-center gap-2 cursor-pointer focus:outline-none"
            aria-haspopup="true"
            aria-expanded={isDropdownOpen}
            type="button"
          >
            <User className="w-6 h-6 text-foreground" />
            <span className="text-foreground font-medium">John Doe</span>
          </button>
          {isDropdownOpen && (
            <div className="absolute right-0 mt-2 w-40 bg-white border border-gray-200 rounded shadow-md z-60">
              <button
                onClick={goToSettings}
                className="flex items-center gap-2 px-4 py-2 hover:bg-gray-100 w-full text-left"
                type="button"
              >
                <Settings className="w-4 h-4" />
                Settings
              </button>
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 px-4 py-2 hover:bg-gray-100 w-full text-left"
                type="button"
              >
                <LogOut className="w-4 h-4" />
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}