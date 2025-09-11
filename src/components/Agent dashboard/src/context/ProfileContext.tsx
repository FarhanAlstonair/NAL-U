import React, { createContext, useContext, useState, ReactNode } from 'react';

interface ProfileData {
  name: string;
  email: string;
  phone: string;
  licenseId: string;
  profilePhoto: string | null;
}

interface ProfileContextType {
  profile: ProfileData;
  updateProfile: (data: Partial<ProfileData>) => void;
  updateProfilePhoto: (photo: string | null) => void;
}

const ProfileContext = createContext<ProfileContextType | undefined>(undefined);

export const useProfile = () => {
  const context = useContext(ProfileContext);
  if (!context) {
    throw new Error('useProfile must be used within a ProfileProvider');
  }
  return context;
};

interface ProfileProviderProps {
  children: ReactNode;
}

export const ProfileProvider: React.FC<ProfileProviderProps> = ({ children }) => {
  const [profile, setProfile] = useState<ProfileData>({
    name: 'Suresh Kumar',
    email: 'suresh.kumar@example.com',
    phone: '+91 98765 43210',
    licenseId: 'RE/2024/001234',
    profilePhoto: null,
  });

  const updateProfile = (data: Partial<ProfileData>) => {
    setProfile(prev => ({ ...prev, ...data }));
  };

  const updateProfilePhoto = (photo: string | null) => {
    setProfile(prev => ({ ...prev, profilePhoto: photo }));
  };

  return (
    <ProfileContext.Provider value={{ profile, updateProfile, updateProfilePhoto }}>
      {children}
    </ProfileContext.Provider>
  );
};