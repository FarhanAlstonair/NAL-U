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
    <header className="bg-white shadow-sm border-b px-8 py-4">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold text-gray-900">Welcome back, John Doe!</h1>
        <div className="flex items-center gap-4">
          <button
            onClick={handleLogout}
            className="text-gray-600 hover:text-gray-800"
          >
            Logout
          </button>
        </div>
      </div>
    </header>
  );
}