import React, { useState, useEffect } from 'react';
import { useToast } from '../../../../hooks/useToast';
import { ConfirmModal } from '../../../../components/ConfirmModal';
import { 
  User, 
  Settings as SettingsIcon, 
  Bell, 
  Shield, 
  MapPin, 
  Phone, 
  Mail, 
  Building, 
  CreditCard, 
  Globe, 
  Camera,
  Save,
  Edit3,
  Eye,
  EyeOff
} from 'lucide-react';

interface UserProfile {
  id: number;
  name: string;
  email: string;
  phone: string;
  company: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  gst_number: string;
  rera_number: string;
  profile_image?: string;
  verified: boolean;
  created_at: string;
}

interface NotificationSettings {
  email_notifications: boolean;
  sms_alerts: boolean;
  push_notifications: boolean;
  marketing_emails: boolean;
  auction_alerts: boolean;
  inquiry_alerts: boolean;
}

interface SecuritySettings {
  two_factor_enabled: boolean;
  login_alerts: boolean;
  password_last_changed: string;
}

export default function Settings() {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [notifications, setNotifications] = useState<NotificationSettings>({
    email_notifications: true,
    sms_alerts: false,
    push_notifications: true,
    marketing_emails: false,
    auction_alerts: true,
    inquiry_alerts: true
  });
  const [security, setSecurity] = useState<SecuritySettings>({
    two_factor_enabled: false,
    login_alerts: true,
    password_last_changed: '2024-01-15'
  });
  const [loading, setLoading] = useState(true);
  const [editMode, setEditMode] = useState(false);
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [passwordData, setPasswordData] = useState({
    current: '',
    new: '',
    confirm: ''
  });
  const [showPassword, setShowPassword] = useState({
    current: false,
    new: false,
    confirm: false
  });
  const toast = useToast();

  useEffect(() => {
    fetchUserProfile();
    fetchSettings();
  }, []);

  const fetchUserProfile = async () => {
    try {
      // Mock user data - replace with actual API call
      const mockProfile: UserProfile = {
        id: 1,
        name: 'Rajesh Kumar Sharma',
        email: 'rajesh.sharma@newageland.in',
        phone: '+91 98765 43210',
        company: 'Sharma Properties Pvt Ltd',
        address: '123, MG Road, Sector 14',
        city: 'Gurgaon',
        state: 'Haryana',
        pincode: '122001',
        gst_number: '06AABCS1234C1Z5',
        rera_number: 'HRERA-PKL-GGM-1234-2023',
        verified: true,
        created_at: '2023-06-15T10:30:00Z'
      };
      setProfile(mockProfile);
    } catch (error) {
      console.error('Error fetching profile:', error);
      toast.error('Failed to load profile data');
    } finally {
      setLoading(false);
    }
  };

  const fetchSettings = async () => {
    try {
      // Mock settings data - replace with actual API calls
      // Settings are already initialized with default values
    } catch (error) {
      console.error('Error fetching settings:', error);
    }
  };

  const updateProfile = async () => {
    if (!profile) return;
    
    try {
      // Mock API call - replace with actual endpoint
      await new Promise(resolve => setTimeout(resolve, 1000));
      toast.success('Profile updated successfully');
      setEditMode(false);
    } catch (error) {
      console.error('Error updating profile:', error);
      toast.error('Failed to update profile');
    }
  };

  const updateNotificationSetting = async (key: keyof NotificationSettings, value: boolean) => {
    try {
      setNotifications(prev => ({ ...prev, [key]: value }));
      // Mock API call - replace with actual endpoint
      await new Promise(resolve => setTimeout(resolve, 500));
      toast.success('Notification settings updated');
    } catch (error) {
      console.error('Error updating notifications:', error);
      toast.error('Failed to update notification settings');
    }
  };

  const toggleTwoFactor = async () => {
    try {
      const newValue = !security.two_factor_enabled;
      setSecurity(prev => ({ ...prev, two_factor_enabled: newValue }));
      // Mock API call - replace with actual endpoint
      await new Promise(resolve => setTimeout(resolve, 1000));
      toast.success(`Two-factor authentication ${newValue ? 'enabled' : 'disabled'}`);
    } catch (error) {
      console.error('Error toggling 2FA:', error);
      toast.error('Failed to update security settings');
    }
  };

  const changePassword = async () => {
    if (passwordData.new !== passwordData.confirm) {
      toast.error('New passwords do not match');
      return;
    }
    if (passwordData.new.length < 8) {
      toast.error('Password must be at least 8 characters long');
      return;
    }
    
    try {
      // Mock API call - replace with actual endpoint
      await new Promise(resolve => setTimeout(resolve, 1000));
      setSecurity(prev => ({ ...prev, password_last_changed: new Date().toISOString().split('T')[0] }));
      setPasswordData({ current: '', new: '', confirm: '' });
      setShowPasswordModal(false);
      toast.success('Password changed successfully');
    } catch (error) {
      console.error('Error changing password:', error);
      toast.error('Failed to change password');
    }
  };

  if (loading) {
    return (
      <div className="flex-1 p-6 lg:p-10">
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#1366ec]"></div>
        </div>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="flex-1 p-6 lg:p-10">
        <div className="text-center py-12">
          <p className="text-neutral-600">Failed to load profile data</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto p-6 lg:p-10 bg-[#f6f7f8]">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-neutral-900">Account Settings</h2>
          <p className="text-neutral-500 mt-1">Manage your profile, preferences, and security settings</p>
        </div>

        <div className="space-y-8">
          {/* Profile Information */}
          <div className="bg-white rounded-lg shadow-sm border border-neutral-200 p-6">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                  <User className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-neutral-900">Profile Information</h3>
                  <p className="text-sm text-neutral-500">Update your personal and business details</p>
                </div>
              </div>
              <button
                onClick={() => editMode ? updateProfile() : setEditMode(true)}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                {editMode ? <Save className="w-4 h-4" /> : <Edit3 className="w-4 h-4" />}
                {editMode ? 'Save Changes' : 'Edit Profile'}
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-1">Full Name</label>
                  {editMode ? (
                    <input
                      type="text"
                      value={profile.name}
                      onChange={(e) => setProfile(prev => prev ? { ...prev, name: e.target.value } : null)}
                      className="w-full px-3 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  ) : (
                    <p className="text-neutral-900">{profile.name}</p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-1">Email Address</label>
                  <div className="flex items-center gap-2">
                    <Mail className="w-4 h-4 text-neutral-400" />
                    <p className="text-neutral-900">{profile.email}</p>
                    {profile.verified && (
                      <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">Verified</span>
                    )}
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-1">Phone Number</label>
                  {editMode ? (
                    <input
                      type="tel"
                      value={profile.phone}
                      onChange={(e) => setProfile(prev => prev ? { ...prev, phone: e.target.value } : null)}
                      className="w-full px-3 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  ) : (
                    <div className="flex items-center gap-2">
                      <Phone className="w-4 h-4 text-neutral-400" />
                      <p className="text-neutral-900">{profile.phone}</p>
                    </div>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-1">Company Name</label>
                  {editMode ? (
                    <input
                      type="text"
                      value={profile.company}
                      onChange={(e) => setProfile(prev => prev ? { ...prev, company: e.target.value } : null)}
                      className="w-full px-3 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  ) : (
                    <div className="flex items-center gap-2">
                      <Building className="w-4 h-4 text-neutral-400" />
                      <p className="text-neutral-900">{profile.company}</p>
                    </div>
                  )}
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-1">Address</label>
                  {editMode ? (
                    <textarea
                      value={`${profile.address}, ${profile.city}, ${profile.state} - ${profile.pincode}`}
                      onChange={(e) => {
                        const parts = e.target.value.split(', ');
                        if (parts.length >= 3) {
                          const statePincode = parts[parts.length - 1].split(' - ');
                          setProfile(prev => prev ? {
                            ...prev,
                            address: parts.slice(0, -2).join(', '),
                            city: parts[parts.length - 2],
                            state: statePincode[0],
                            pincode: statePincode[1] || ''
                          } : null);
                        }
                      }}
                      rows={3}
                      className="w-full px-3 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  ) : (
                    <div className="flex items-start gap-2">
                      <MapPin className="w-4 h-4 text-neutral-400 mt-1" />
                      <div>
                        <p className="text-neutral-900">{profile.address}</p>
                        <p className="text-neutral-900">{profile.city}, {profile.state} - {profile.pincode}</p>
                      </div>
                    </div>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-1">GST Number</label>
                  {editMode ? (
                    <input
                      type="text"
                      value={profile.gst_number}
                      onChange={(e) => setProfile(prev => prev ? { ...prev, gst_number: e.target.value } : null)}
                      className="w-full px-3 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  ) : (
                    <div className="flex items-center gap-2">
                      <CreditCard className="w-4 h-4 text-neutral-400" />
                      <p className="text-neutral-900">{profile.gst_number}</p>
                    </div>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-1">RERA Number</label>
                  {editMode ? (
                    <input
                      type="text"
                      value={profile.rera_number}
                      onChange={(e) => setProfile(prev => prev ? { ...prev, rera_number: e.target.value } : null)}
                      className="w-full px-3 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  ) : (
                    <div className="flex items-center gap-2">
                      <Shield className="w-4 h-4 text-neutral-400" />
                      <p className="text-neutral-900">{profile.rera_number}</p>
                    </div>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-1">Member Since</label>
                  <div className="flex items-center gap-2">
                    <Globe className="w-4 h-4 text-neutral-400" />
                    <p className="text-neutral-900">{new Date(profile.created_at).toLocaleDateString('en-IN', {
                      month: 'long',
                      day: 'numeric',
                      year: 'numeric'
                    })}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Notification Settings */}
          <div className="bg-white rounded-lg shadow-sm border border-neutral-200 p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center">
                <Bell className="w-5 h-5 text-yellow-600" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-neutral-900">Notification Preferences</h3>
                <p className="text-sm text-neutral-500">Choose how you want to receive notifications</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {Object.entries(notifications).map(([key, value]) => {
                const labels = {
                  email_notifications: 'Email Notifications',
                  sms_alerts: 'SMS Alerts',
                  push_notifications: 'Push Notifications',
                  marketing_emails: 'Marketing Emails',
                  auction_alerts: 'Auction Alerts',
                  inquiry_alerts: 'Property Inquiry Alerts'
                };
                
                return (
                  <div key={key} className="flex items-center justify-between p-4 border border-neutral-200 rounded-lg">
                    <span className="text-sm font-medium text-neutral-700">{labels[key as keyof typeof labels]}</span>
                    <button
                      onClick={() => updateNotificationSetting(key as keyof NotificationSettings, !value)}
                      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                        value ? 'bg-blue-600' : 'bg-neutral-300'
                      }`}
                    >
                      <span
                        className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                          value ? 'translate-x-6' : 'translate-x-1'
                        }`}
                      />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Security Settings */}
          <div className="bg-white rounded-lg shadow-sm border border-neutral-200 p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                <Shield className="w-5 h-5 text-red-600" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-neutral-900">Security Settings</h3>
                <p className="text-sm text-neutral-500">Manage your account security and privacy</p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 border border-neutral-200 rounded-lg">
                <div>
                  <span className="text-sm font-medium text-neutral-700">Two-Factor Authentication</span>
                  <p className="text-xs text-neutral-500">Add an extra layer of security to your account</p>
                </div>
                <button
                  onClick={toggleTwoFactor}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    security.two_factor_enabled ? 'bg-green-600' : 'bg-neutral-300'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      security.two_factor_enabled ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>

              <div className="flex items-center justify-between p-4 border border-neutral-200 rounded-lg">
                <div>
                  <span className="text-sm font-medium text-neutral-700">Login Alerts</span>
                  <p className="text-xs text-neutral-500">Get notified of new login attempts</p>
                </div>
                <button
                  onClick={() => setSecurity(prev => ({ ...prev, login_alerts: !prev.login_alerts }))}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    security.login_alerts ? 'bg-blue-600' : 'bg-neutral-300'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      security.login_alerts ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>

              <div className="flex items-center justify-between p-4 border border-neutral-200 rounded-lg">
                <div>
                  <span className="text-sm font-medium text-neutral-700">Password</span>
                  <p className="text-xs text-neutral-500">Last changed on {new Date(security.password_last_changed).toLocaleDateString('en-IN')}</p>
                </div>
                <button
                  onClick={() => setShowPasswordModal(true)}
                  className="px-4 py-2 bg-neutral-100 text-neutral-700 rounded-lg hover:bg-neutral-200 transition-colors text-sm font-medium"
                >
                  Change Password
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Change Password Modal */}
        <ConfirmModal
          isOpen={showPasswordModal}
          title="Change Password"
          message=""
          confirmText="Change Password"
          cancelText="Cancel"
          onConfirm={changePassword}
          onCancel={() => {
            setShowPasswordModal(false);
            setPasswordData({ current: '', new: '', confirm: '' });
          }}
          variant="info"
        >
          <div className="space-y-4 mt-4">
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-1">Current Password</label>
              <div className="relative">
                <input
                  type={showPassword.current ? 'text' : 'password'}
                  value={passwordData.current}
                  onChange={(e) => setPasswordData(prev => ({ ...prev, current: e.target.value }))}
                  className="w-full px-3 py-2 pr-10 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter current password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(prev => ({ ...prev, current: !prev.current }))}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-neutral-400 hover:text-neutral-600"
                >
                  {showPassword.current ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-1">New Password</label>
              <div className="relative">
                <input
                  type={showPassword.new ? 'text' : 'password'}
                  value={passwordData.new}
                  onChange={(e) => setPasswordData(prev => ({ ...prev, new: e.target.value }))}
                  className="w-full px-3 py-2 pr-10 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter new password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(prev => ({ ...prev, new: !prev.new }))}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-neutral-400 hover:text-neutral-600"
                >
                  {showPassword.new ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-1">Confirm New Password</label>
              <div className="relative">
                <input
                  type={showPassword.confirm ? 'text' : 'password'}
                  value={passwordData.confirm}
                  onChange={(e) => setPasswordData(prev => ({ ...prev, confirm: e.target.value }))}
                  className="w-full px-3 py-2 pr-10 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Confirm new password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(prev => ({ ...prev, confirm: !prev.confirm }))}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-neutral-400 hover:text-neutral-600"
                >
                  {showPassword.confirm ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>
          </div>
        </ConfirmModal>
      </div>
    </div>
  );
}
