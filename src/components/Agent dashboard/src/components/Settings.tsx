import React, { useState, useRef } from 'react';
import { 
  User, 
  Shield, 
  Bell, 
  Palette, 
  Link, 
  CreditCard, 
  Lock, 
  HelpCircle,
  Camera,
  Edit,
  Save,
  X,
  Check,
  Eye,
  EyeOff,
  Download,
  Upload,
  Globe,
  Smartphone,
  Mail,
  MessageCircle,
  Calendar,
  Cloud,
  Key,
  Settings as SettingsIcon,
  ChevronRight,
  AlertTriangle,
  Info
} from 'lucide-react';

interface SettingsProps {}

const Settings: React.FC<SettingsProps> = () => {
  const [activeTab, setActiveTab] = useState('profile');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  // Local profile state as fallback
  const [profile, setProfile] = useState({
    name: 'Suresh Kumar',
    email: 'suresh.kumar@example.com',
    phone: '+91 98765 43210',
    licenseId: 'RE/2024/001234',
    profilePhoto: null as string | null,
  });

  const updateProfile = (data: Partial<typeof profile>) => {
    setProfile(prev => ({ ...prev, ...data }));
  };

  const updateProfilePhoto = (photo: string | null) => {
    setProfile(prev => ({ ...prev, profilePhoto: photo }));
  };

  const resizeAndCropImage = (file: File): Promise<string> => {
    return new Promise((resolve) => {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d')!;
      const img = new Image();
      
      img.onload = () => {
        const size = 400; // Professional size
        canvas.width = size;
        canvas.height = size;
        
        // Calculate crop dimensions for square aspect ratio
        const minDim = Math.min(img.width, img.height);
        const cropX = (img.width - minDim) / 2;
        const cropY = (img.height - minDim) / 2;
        
        // Draw cropped and resized image
        ctx.drawImage(img, cropX, cropY, minDim, minDim, 0, 0, size, size);
        
        // Convert to high-quality JPEG
        resolve(canvas.toDataURL('image/jpeg', 0.9));
      };
      
      img.src = URL.createObjectURL(file);
    });
  };

  const handlePhotoUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      try {
        const resizedImage = await resizeAndCropImage(file);
        updateProfilePhoto(resizedImage);
      } catch (error) {
        console.error('Error processing image:', error);
      }
    }
  };

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  };

  const tabs = [
    { id: 'profile', label: 'Profile & Personal Info', icon: User },
    { id: 'security', label: 'Account & Security', icon: Shield },
    { id: 'notifications', label: 'Notification Preferences', icon: Bell },
    { id: 'dashboard', label: 'Dashboard Customization', icon: Palette },
    { id: 'integrations', label: 'Integrations', icon: Link },
    { id: 'payment', label: 'Payment & Billing', icon: CreditCard },
    { id: 'privacy', label: 'Privacy & Permissions', icon: Lock },
    { id: 'support', label: 'Support & Help', icon: HelpCircle },
  ];

  const renderProfileTab = () => (
    <div className="p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Personal Information</h2>
          <p className="text-slate-600 mt-1">Manage your profile and account details</p>
        </div>
      <button 
  onClick={() => setIsEditing(!isEditing)} 
  className={`flex items-center space-x-2 px-6 py-3 rounded-xl font-semibold transition-all duration-200 transform hover:scale-105 shadow-md hover:shadow-lg ${ 
    isEditing ? 'bg-red-600 text-white hover:bg-red-700' : 'bg-blue-600 text-black hover:bg-blue-700' 
  }`} 
>
  {isEditing ? <X className="w-5 h-5" /> : <Edit className="w-5 h-5" />}
  <span>{isEditing ? 'Cancel' : 'Edit Profile'}</span>
</button>

      </div>

      {/* Profile Photo Upload */}
      <div className="bg-gradient-to-br from-slate-50 to-white rounded-2xl p-8 mb-8 border border-slate-200">
        <div className="text-center">
          <h3 className="text-xl font-bold text-slate-900 mb-2">Profile Photo</h3>
          <p className="text-slate-600 mb-6">Upload a professional photo to personalize your profile</p>
          
          <div className="flex justify-center space-x-4">
            <button 
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center space-x-2 px-6 py-3 bg-slate-700 text-black hover:bg-slate-800 font-medium transition-colors duration-200 rounded-xl shadow-md hover:shadow-lg"
            >
              <Camera className="w-5 h-5" />
              <span>Change Photo</span>
            </button>
            
            {profile.profilePhoto && (
              <button 
                onClick={() => updateProfilePhoto(null)}
                className="inline-flex items-center space-x-2 px-6 py-3 bg-red-100 text-red-700 hover:bg-red-200 font-medium transition-colors duration-200 rounded-xl border border-red-300"
              >
                <X className="w-5 h-5" />
                <span>Remove Photo</span>
              </button>
            )}
          </div>
          
          <p className="text-sm text-slate-500 mt-4">
            {profile.profilePhoto ? 'Photo uploaded! Check your navbar avatar.' : 'No photo uploaded yet.'}
          </p>
          
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handlePhotoUpload}
            className="hidden"
          />
        </div>
      </div>

      {/* Form Fields */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="text-sm font-semibold text-slate-700">Full Name</label>
          <input
            type="text"
            value={profile.name}
            onChange={(e) => updateProfile({ name: e.target.value })}
            disabled={!isEditing}
            className="w-full px-4 py-3 bg-white border border-slate-300 rounded-xl focus:ring-2 focus:ring-slate-500 focus:border-slate-500 disabled:bg-slate-50 disabled:text-slate-500 transition-all duration-200 font-medium"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-semibold text-slate-700">Email Address</label>
          <input
            type="email"
            value={profile.email}
            onChange={(e) => updateProfile({ email: e.target.value })}
            disabled={!isEditing}
            className="w-full px-4 py-3 bg-white border border-slate-300 rounded-xl focus:ring-2 focus:ring-slate-500 focus:border-slate-500 disabled:bg-slate-50 disabled:text-slate-500 transition-all duration-200 font-medium"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-semibold text-slate-700">Phone Number</label>
          <input
            type="tel"
            value={profile.phone}
            onChange={(e) => updateProfile({ phone: e.target.value })}
            disabled={!isEditing}
            className="w-full px-4 py-3 bg-white border border-slate-300 rounded-xl focus:ring-2 focus:ring-slate-500 focus:border-slate-500 disabled:bg-slate-50 disabled:text-slate-500 transition-all duration-200 font-medium"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-semibold text-slate-700">Agent License</label>
          <input
            type="text"
            value={profile.licenseId}
            onChange={(e) => updateProfile({ licenseId: e.target.value })}
            disabled={!isEditing}
            className="w-full px-4 py-3 bg-white border border-slate-300 rounded-xl focus:ring-2 focus:ring-slate-500 focus:border-slate-500 disabled:bg-slate-50 disabled:text-slate-500 transition-all duration-200 font-medium"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-semibold text-slate-700">RERA ID</label>
          <input
            type="text"
            defaultValue="MahaRERA/A51234"
            disabled={!isEditing}
            className="w-full px-4 py-3 bg-white border border-slate-300 rounded-xl focus:ring-2 focus:ring-slate-500 focus:border-slate-500 disabled:bg-slate-50 disabled:text-slate-500 transition-all duration-200 font-medium"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-semibold text-slate-700">Company Name</label>
          <input
            type="text"
            defaultValue="NAL India Real Estate"
            disabled={!isEditing}
            className="w-full px-4 py-3 bg-white border border-slate-300 rounded-xl focus:ring-2 focus:ring-slate-500 focus:border-slate-500 disabled:bg-slate-50 disabled:text-slate-500 transition-all duration-200 font-medium"
          />
        </div>

        <div className="lg:col-span-2 space-y-2">
          <label className="text-sm font-semibold text-slate-700">Business Tagline</label>
          <input
            type="text"
            defaultValue="Your Trusted Real Estate Partner"
            disabled={!isEditing}
            className="w-full px-4 py-3 bg-white border border-slate-300 rounded-xl focus:ring-2 focus:ring-slate-500 focus:border-slate-500 disabled:bg-slate-50 disabled:text-slate-500 transition-all duration-200 font-medium"
          />
        </div>
      </div>

      {isEditing && (
        <div className="flex justify-end space-x-4 mt-8 pt-6 border-t border-slate-200">
          <button
            onClick={() => setIsEditing(false)}
            className="px-6 py-3 text-slate-700 bg-white border border-slate-300 rounded-xl hover:bg-slate-50 transition-all duration-200 font-semibold flex items-center space-x-2"
          >
            <X className="w-4 h-4" />
            <span>Cancel</span>
          </button>
          <button
            onClick={() => setIsEditing(false)}
            className="flex items-center space-x-2 px-6 py-3 bg-[#0056D2] text-white rounded-xl shadow-md hover:bg-[#0047B3] hover:shadow-lg hover:text-[#F7F7F7] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Save className="w-4 h-4" />
            <span>Save Changes</span>
          </button>
        </div>
      )}
    </div>
  );

  const renderSecurityTab = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Change Password</h3>
        <div className="space-y-4 max-w-md">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Current Password</label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                className="w-full px-3 py-2 pr-10 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#2B256D] focus:border-[#2B256D]"
              />
              <button
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">New Password</label>
            <div className="relative">
              <input
                type={showConfirmPassword ? "text" : "password"}
                className="w-full px-3 py-2 pr-10 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#2B256D] focus:border-[#2B256D]"
              />
              <button
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <button className="w-full px-4 py-2 bg-[#2B256D] text-white rounded-lg hover:bg-[#4A3F8C] transition-colors">
            Update Password
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Two-Factor Authentication</h3>
        <div className="flex items-center justify-between">
          <div>
            <p className="font-medium text-gray-900">Enable 2FA</p>
            <p className="text-sm text-gray-600">Add an extra layer of security to your account</p>
          </div>
          <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
            Enable
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Active Sessions</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
            <div className="flex items-center space-x-3">
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              <div>
                <p className="font-medium text-gray-900">Current Session</p>
                <p className="text-sm text-gray-600">Chrome on Windows • Last active now</p>
              </div>
            </div>
            <span className="text-sm text-green-600 font-medium">Current</span>
          </div>
          <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
            <div className="flex items-center space-x-3">
              <div className="w-3 h-3 bg-gray-400 rounded-full"></div>
              <div>
                <p className="font-medium text-gray-900">Mobile Session</p>
                <p className="text-sm text-gray-600">Safari on iPhone • Last active 2 hours ago</p>
              </div>
            </div>
            <button className="text-sm text-red-600 hover:text-red-700">Terminate</button>
          </div>
        </div>
      </div>
    </div>
  );

  const renderNotificationsTab = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Notification Channels</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Mail className="w-5 h-5 text-blue-600" />
              <div>
                <p className="font-medium text-gray-900">Email Notifications</p>
                <p className="text-sm text-gray-600">Receive notifications via email</p>
              </div>
            </div>
            <input type="checkbox" defaultChecked className="rounded" />
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Smartphone className="w-5 h-5 text-green-600" />
              <div>
                <p className="font-medium text-gray-900">SMS Notifications</p>
                <p className="text-sm text-gray-600">Receive notifications via SMS</p>
              </div>
            </div>
            <input type="checkbox" className="rounded" />
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <MessageCircle className="w-5 h-5 text-green-500" />
              <div>
                <p className="font-medium text-gray-900">WhatsApp Notifications</p>
                <p className="text-sm text-gray-600">Receive notifications via WhatsApp</p>
              </div>
            </div>
            <input type="checkbox" defaultChecked className="rounded" />
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Notification Types</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-gray-900">New Leads</p>
              <p className="text-sm text-gray-600">When someone shows interest in your properties</p>
            </div>
            <input type="checkbox" defaultChecked className="rounded" />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-gray-900">Visit Reminders</p>
              <p className="text-sm text-gray-600">Reminders for scheduled property visits</p>
            </div>
            <input type="checkbox" defaultChecked className="rounded" />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-gray-900">Payment Updates</p>
              <p className="text-sm text-gray-600">Commission payments and financial updates</p>
            </div>
            <input type="checkbox" defaultChecked className="rounded" />
          </div>
        </div>
      </div>
    </div>
  );

  const renderDashboardTab = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Appearance</h3>
        <div className="flex items-center justify-between">
          <div>
            <p className="font-medium text-gray-900">Dark Mode</p>
            <p className="text-sm text-gray-600">Switch between light and dark themes</p>
          </div>
          <button
            onClick={() => setDarkMode(!darkMode)}
            className={`px-4 py-2 rounded-lg transition-colors ${
              darkMode 
                ? 'bg-[#2B256D] text-white' 
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            {darkMode ? 'Enabled' : 'Disabled'}
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Dashboard Widgets</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-gray-900">Quick Stats</p>
              <p className="text-sm text-gray-600">Show property statistics on dashboard</p>
            </div>
            <input type="checkbox" defaultChecked className="rounded" />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-gray-900">Top Properties</p>
              <p className="text-sm text-gray-600">Display your best performing properties</p>
            </div>
            <input type="checkbox" defaultChecked className="rounded" />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-gray-900">Recent Activities</p>
              <p className="text-sm text-gray-600">Show recent property activities</p>
            </div>
            <input type="checkbox" className="rounded" />
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Regional Settings</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Language</label>
            <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#2B256D] focus:border-[#2B256D]">
              <option>English</option>
              <option>Hindi</option>
              <option>Marathi</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Currency</label>
            <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#2B256D] focus:border-[#2B256D]">
              <option>Indian Rupee (₹)</option>
              <option>US Dollar ($)</option>
              <option>Euro (€)</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Date Format</label>
            <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#2B256D] focus:border-[#2B256D]">
              <option>DD/MM/YYYY</option>
              <option>MM/DD/YYYY</option>
              <option>YYYY-MM-DD</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Measurement Units</label>
            <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#2B256D] focus:border-[#2B256D]">
              <option>Square Feet</option>
              <option>Square Meters</option>
              <option>Acres</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );

  const renderIntegrationsTab = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Calendar Integration</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
            <div className="flex items-center space-x-3">
              <Calendar className="w-5 h-5 text-blue-600" />
              <div>
                <p className="font-medium text-gray-900">Google Calendar</p>
                <p className="text-sm text-gray-600">Sync your property visits with Google Calendar</p>
              </div>
            </div>
            <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
              Connect
            </button>
          </div>
          <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
            <div className="flex items-center space-x-3">
              <Calendar className="w-5 h-5 text-blue-700" />
              <div>
                <p className="font-medium text-gray-900">Outlook Calendar</p>
                <p className="text-sm text-gray-600">Sync your property visits with Outlook</p>
              </div>
            </div>
            <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
              Connect
            </button>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Communication Platforms</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
            <div className="flex items-center space-x-3">
              <MessageCircle className="w-5 h-5 text-green-500" />
              <div>
                <p className="font-medium text-gray-900">WhatsApp Business</p>
                <p className="text-sm text-gray-600">Connect your WhatsApp Business account</p>
              </div>
            </div>
            <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
              Connect
            </button>
          </div>
          <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
            <div className="flex items-center space-x-3">
              <Mail className="w-5 h-5 text-blue-600" />
              <div>
                <p className="font-medium text-gray-900">Gmail</p>
                <p className="text-sm text-gray-600">Connect your Gmail account</p>
              </div>
            </div>
            <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
              Connect
            </button>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Cloud Storage</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
            <div className="flex items-center space-x-3">
              <Cloud className="w-5 h-5 text-blue-500" />
              <div>
                <p className="font-medium text-gray-900">Google Drive</p>
                <p className="text-sm text-gray-600">Backup documents to Google Drive</p>
              </div>
            </div>
            <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
              Connect
            </button>
          </div>
          <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
            <div className="flex items-center space-x-3">
              <Cloud className="w-5 h-5 text-blue-600" />
              <div>
                <p className="font-medium text-gray-900">Dropbox</p>
                <p className="text-sm text-gray-600">Backup documents to Dropbox</p>
              </div>
            </div>
            <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
              Connect
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  const renderPaymentTab = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Bank Details</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Account Holder Name</label>
            <input
              type="text"
              defaultValue="Suresh Kumar"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#2B256D] focus:border-[#2B256D]"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Account Number</label>
            <input
              type="text"
              defaultValue="1234567890"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#2B256D] focus:border-[#2B256D]"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">IFSC Code</label>
            <input
              type="text"
              defaultValue="SBIN0001234"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#2B256D] focus:border-[#2B256D]"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Bank Name</label>
            <input
              type="text"
              defaultValue="State Bank of India"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#2B256D] focus:border-[#2B256D]"
            />
          </div>
        </div>
        <button className="mt-6 px-4 py-2 bg-[#2B256D] text-white rounded-lg hover:bg-[#4A3F8C] transition-colors">
          Update Bank Details
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Subscription Plan</h3>
        <div className="border border-gray-200 rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h4 className="text-lg font-semibold text-gray-900">Professional Plan</h4>
              <p className="text-gray-600">₹999/month</p>
            </div>
            <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">
              Active
            </span>
          </div>
          <ul className="space-y-2 text-sm text-gray-600">
            <li>• Unlimited property listings</li>
            <li>• Advanced analytics</li>
            <li>• Priority support</li>
            <li>• Custom branding</li>
          </ul>
          <div className="mt-6 flex space-x-3">
            <button className="px-4 py-2 bg-[#2B256D] text-white rounded-lg hover:bg-[#4A3F8C] transition-colors">
              Upgrade Plan
            </button>
            <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
              Cancel Subscription
            </button>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Billing History</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
            <div>
              <p className="font-medium text-gray-900">Professional Plan - March 2024</p>
              <p className="text-sm text-gray-600">March 1, 2024</p>
            </div>
            <div className="flex items-center space-x-3">
              <span className="font-medium text-gray-900">₹999</span>
              <button className="flex items-center space-x-1 text-[#2B256D] hover:text-[#4A3F8C]">
                <Download className="w-4 h-4" />
                <span>Download</span>
              </button>
            </div>
          </div>
          <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
            <div>
              <p className="font-medium text-gray-900">Professional Plan - February 2024</p>
              <p className="text-sm text-gray-600">February 1, 2024</p>
            </div>
            <div className="flex items-center space-x-3">
              <span className="font-medium text-gray-900">₹999</span>
              <button className="flex items-center space-x-1 text-[#2B256D] hover:text-[#4A3F8C]">
                <Download className="w-4 h-4" />
                <span>Download</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderPrivacyTab = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Data Sharing</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-gray-900">Share with Clients</p>
              <p className="text-sm text-gray-600">Allow clients to view your contact information</p>
            </div>
            <input type="checkbox" defaultChecked className="rounded" />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-gray-900">Share with Admins</p>
              <p className="text-sm text-gray-600">Allow administrators to view your data</p>
            </div>
            <input type="checkbox" defaultChecked className="rounded" />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-gray-900">Analytics Sharing</p>
              <p className="text-sm text-gray-600">Share anonymous usage data for improvements</p>
            </div>
            <input type="checkbox" className="rounded" />
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">API Access</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
            <div>
              <p className="font-medium text-gray-900">API Key</p>
              <p className="text-sm text-gray-600">sk_live_1234567890abcdef</p>
            </div>
            <button className="text-[#2B256D] hover:text-[#4A3F8C]">Regenerate</button>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-gray-900">API Access</p>
              <p className="text-sm text-gray-600">Enable API access for third-party integrations</p>
            </div>
            <input type="checkbox" className="rounded" />
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Data Export</h3>
        <div className="space-y-4">
          <button className="w-full flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
            <div>
              <p className="font-medium text-gray-900">Export My Data</p>
              <p className="text-sm text-gray-600">Download all your data in JSON format</p>
            </div>
            <Download className="w-5 h-5 text-[#2B256D]" />
          </button>
          <button className="w-full flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
            <div>
              <p className="font-medium text-gray-900">Delete My Account</p>
              <p className="text-sm text-gray-600">Permanently delete your account and all data</p>
            </div>
            <AlertTriangle className="w-5 h-5 text-red-600" />
          </button>
        </div>
      </div>
    </div>
  );

  const renderSupportTab = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Contact Support</h3>
        <div className="space-y-4">
          <div className="flex items-center space-x-3 p-4 border border-gray-200 rounded-lg">
            <Mail className="w-5 h-5 text-[#2B256D]" />
            <div>
              <p className="font-medium text-gray-900">Email Support</p>
              <p className="text-sm text-gray-600">support@agentdashboard.com</p>
            </div>
          </div>
          <div className="flex items-center space-x-3 p-4 border border-gray-200 rounded-lg">
            <Smartphone className="w-5 h-5 text-[#2B256D]" />
            <div>
              <p className="font-medium text-gray-900">Phone Support</p>
              <p className="text-sm text-gray-600">+91 1800-123-4567 (9 AM - 6 PM IST)</p>
            </div>
          </div>
          <div className="flex items-center space-x-3 p-4 border border-gray-200 rounded-lg">
            <MessageCircle className="w-5 h-5 text-[#2B256D]" />
            <div>
              <p className="font-medium text-gray-900">Live Chat</p>
              <p className="text-sm text-gray-600">Available 24/7 for urgent issues</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Frequently Asked Questions</h3>
        <div className="space-y-4">
          <div className="border border-gray-200 rounded-lg">
            <button className="w-full flex items-center justify-between p-4 text-left">
              <span className="font-medium text-gray-900">How do I add a new property?</span>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </button>
          </div>
          <div className="border border-gray-200 rounded-lg">
            <button className="w-full flex items-center justify-between p-4 text-left">
              <span className="font-medium text-gray-900">How do I schedule a site visit?</span>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </button>
          </div>
          <div className="border border-gray-200 rounded-lg">
            <button className="w-full flex items-center justify-between p-4 text-left">
              <span className="font-medium text-gray-900">How do I track my commissions?</span>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </button>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Report a Problem</h3>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Subject</label>
            <input
              type="text"
              placeholder="Brief description of the issue"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#2B256D] focus:border-[#2B256D]"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
            <textarea
              rows={4}
              placeholder="Detailed description of the problem..."
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#2B256D] focus:border-[#2B256D]"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Priority</label>
            <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#2B256D] focus:border-[#2B256D]">
              <option>Low</option>
              <option>Medium</option>
              <option>High</option>
              <option>Critical</option>
            </select>
          </div>
          <button className="w-full px-4 py-2 bg-[#2B256D] text-white rounded-lg hover:bg-[#4A3F8C] transition-colors">
            Submit Report
          </button>
        </div>
      </div>
    </div>
  );

  const renderTabContent = () => {
    switch (activeTab) {
      case 'profile':
        return renderProfileTab();
      case 'security':
        return renderSecurityTab();
      case 'notifications':
        return renderNotificationsTab();
      case 'dashboard':
        return renderDashboardTab();
      case 'integrations':
        return renderIntegrationsTab();
      case 'payment':
        return renderPaymentTab();
      case 'privacy':
        return renderPrivacyTab();
      case 'support':
        return renderSupportTab();
      default:
        return renderProfileTab();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50/20">
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Header */}
        <div className="mb-10">
          <h1 className="text-4xl font-bold text-slate-900 mb-2">Account Settings</h1>
          <p className="text-slate-600 text-lg">Manage your profile and preferences</p>
        </div>

        <div className="flex gap-8">
          {/* Navigation Sidebar */}
          <div className="w-80 flex-shrink-0">
            <div className="bg-white rounded-2xl shadow-lg border border-slate-200/50 overflow-hidden sticky top-6">
              <div className="p-6 bg-gradient-to-r from-slate-800 to-slate-900 text-black">
                <h3 className="font-bold text-lg">Navigation</h3>
                <p className="text-black-300 text-sm mt-1">Manage your account</p>
              </div>
              <nav className="p-4 space-y-1">
                {tabs.map((tab) => {
                  const Icon = tab.icon;
                  return (
                   <button 
  key={tab.id} 
  onClick={() => setActiveTab(tab.id)} 
  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 text-left group ${ 
    activeTab === tab.id ? 'bg-[#0056D2] text-white shadow-md' : 'text-slate-700 hover:bg-[#B8D4FF] hover:text-slate-800' 
  }`} 
>
  <Icon 
    className={`w-5 h-5 flex-shrink-0 transition-colors ${ 
      activeTab === tab.id ? 'text-white' : 'text-slate-400 group-hover:text-slate-600' 
    }`} 
  />
  <span className="font-medium">{tab.label}</span>
</button>

                  );
                })}
              </nav>
            </div>
          </div>

          {/* Content Area */}
          <div className="flex-1 min-w-0">
            <div className="bg-white rounded-2xl shadow-lg border border-slate-200/50">
              {renderTabContent()}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
