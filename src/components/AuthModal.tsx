import React, { useState } from 'react';

interface AuthModalProps {
  onClose: () => void;
  onSuccess?: (userData: any) => void;
}

const AuthModal: React.FC<AuthModalProps> = ({ onClose, onSuccess }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [loginData, setLoginData] = useState({ emailMobile: '', password: '' });
  const [signupData, setSignupData] = useState({
    userRole: '', fullName: '', email: '', mobile: '', password: '', confirmPassword: '',
    hasAgency: '', agencyName: '', reraNumber: '', experience: '', officeAddress: '',
    documents: null, profilePhoto: null, areasOfOperation: '', propertyTypes: [],
    specialization: '', website: ''
  });

  const handleLoginChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setLoginData({ ...loginData, [e.target.name]: e.target.value });
  };

  const handleSignupChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    const target = e.target as HTMLInputElement;
    
    if (type === 'file') {
      setSignupData({ ...signupData, [name]: target.files });
    } else if (type === 'checkbox' && name === 'propertyTypes') {
      const updatedTypes = target.checked 
        ? [...signupData.propertyTypes, value]
        : signupData.propertyTypes.filter(type => type !== value);
      setSignupData({ ...signupData, propertyTypes: updatedTypes });
    } else {
      setSignupData({ ...signupData, [name]: value });
    }
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const userData = {
      fullName: 'User',
      email: loginData.emailMobile,
      userRole: 'buyer'
    };
    onSuccess?.(userData);
  };

  const handleSignupSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (signupData.password !== signupData.confirmPassword) {
      alert('Passwords do not match');
      return;
    }
    const userData = {
      fullName: signupData.fullName,
      email: signupData.email,
      userRole: signupData.userRole
    };
    onSuccess?.(userData);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl w-96 h-[600px] overflow-hidden">
        <div className="flex justify-between items-center p-4 border-b bg-white sticky top-0 z-10">
          <h2 className="text-lg font-semibold">NAL India</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 text-xl">×</button>
        </div>
        
        <div className="overflow-y-auto h-[540px] p-6">
          {isLogin ? (
            <>
              <h3 className="text-xl font-semibold mb-6">Login</h3>
              <form onSubmit={handleLoginSubmit} className="space-y-4">
                <div>
                  <input
                    type="text"
                    name="emailMobile"
                    placeholder="Email/Phone"
                    value={loginData.emailMobile}
                    onChange={handleLoginChange}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#0056D2]"
                    required
                  />
                </div>
                <div>
                  <input
                    type="password"
                    name="password"
                    placeholder="Password"
                    value={loginData.password}
                    onChange={handleLoginChange}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#0056D2]"
                    required
                  />
                </div>
                <div className="text-right">
                  <a href="#" className="text-sm text-[#0056D2] hover:underline">Forgot Password?</a>
                </div>
                <button
                  type="submit"
                  className="w-full bg-[#0056D2] text-white py-3 rounded-lg font-medium hover:bg-[#0056D2]/90 transition-colors"
                >
                  Login
                </button>
                <button
                  type="button"
                  className="w-full border border-gray-300 py-3 rounded-lg font-medium hover:bg-gray-50 transition-colors flex items-center justify-center gap-2"
                >
                  <span className="text-lg">G</span>
                  Continue with Google
                </button>
                <div className="text-center">
                  <span className="text-gray-600">Don't have an account? </span>
                  <button
                    type="button"
                    onClick={() => setIsLogin(false)}
                    className="text-[#0056D2] hover:underline font-medium"
                  >
                    Create an account
                  </button>
                </div>
              </form>
            </>
          ) : (
            <>
              <h3 className="text-xl font-semibold mb-6">Create Account</h3>
              <form onSubmit={handleSignupSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">User Role</label>
                  <div className="flex gap-2">
                    {['buyer', 'seller', 'agent'].map((role) => (
                      <button
                        key={role}
                        type="button"
                        onClick={() => setSignupData({ ...signupData, userRole: role })}
                        className={`flex-1 py-2 px-4 rounded-lg border-2 font-medium transition-colors ${
                          signupData.userRole === role
                            ? 'bg-[#0056D2] text-white border-[#0056D2]'
                            : 'border-gray-300 text-gray-700 hover:border-[#0056D2]'
                        }`}
                      >
                        {role.charAt(0).toUpperCase() + role.slice(1)}
                      </button>
                    ))}
                  </div>
                </div>

                {signupData.userRole === 'agent' && (
                  <div>
                    <label className="block text-sm font-medium mb-2">Do you belong to an Agency?</label>
                    <div className="flex gap-2">
                      {['yes', 'no'].map((option) => (
                        <button
                          key={option}
                          type="button"
                          onClick={() => setSignupData({ ...signupData, hasAgency: option })}
                          className={`flex-1 py-2 px-4 rounded-lg border-2 font-medium transition-colors ${
                            signupData.hasAgency === option
                              ? 'bg-[#0056D2] text-white border-[#0056D2]'
                              : 'border-gray-300 text-gray-700 hover:border-[#0056D2]'
                          }`}
                        >
                          {option.charAt(0).toUpperCase() + option.slice(1)}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <input
                  type="text"
                  name="fullName"
                  placeholder="Full Name"
                  value={signupData.fullName}
                  onChange={handleSignupChange}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#0056D2]"
                  required
                />
                <input
                  type="email"
                  name="email"
                  placeholder="Email"
                  value={signupData.email}
                  onChange={handleSignupChange}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#0056D2]"
                  required
                />
                <input
                  type="tel"
                  name="mobile"
                  placeholder="Mobile"
                  value={signupData.mobile}
                  onChange={handleSignupChange}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#0056D2]"
                  required
                />
                <input
                  type="password"
                  name="password"
                  placeholder="Password"
                  value={signupData.password}
                  onChange={handleSignupChange}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#0056D2]"
                  required
                />
                <input
                  type="password"
                  name="confirmPassword"
                  placeholder="Confirm Password"
                  value={signupData.confirmPassword}
                  onChange={handleSignupChange}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#0056D2]"
                  required
                />

                {signupData.userRole === 'agent' && signupData.hasAgency === 'yes' && (
                  <>
                    <div className="border-t pt-4">
                      <h4 className="font-medium mb-3">Professional Details</h4>
                      <div className="space-y-3">
                        <input
                          type="text"
                          name="agencyName"
                          placeholder="Agency / Company Name"
                          value={signupData.agencyName}
                          onChange={handleSignupChange}
                          className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#0056D2]"
                        />
                        <input
                          type="text"
                          name="reraNumber"
                          placeholder="RERA Number / License ID"
                          value={signupData.reraNumber}
                          onChange={handleSignupChange}
                          className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#0056D2]"
                        />
                        <input
                          type="number"
                          name="experience"
                          placeholder="Years of Experience"
                          value={signupData.experience}
                          onChange={handleSignupChange}
                          className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#0056D2]"
                          min="0"
                        />
                        <input
                          type="text"
                          name="officeAddress"
                          placeholder="Office Address / City"
                          value={signupData.officeAddress}
                          onChange={handleSignupChange}
                          className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#0056D2]"
                        />
                      </div>
                    </div>

                    <div className="border-t pt-4">
                      <h4 className="font-medium mb-3">Verification</h4>
                      <div className="space-y-3">
                        <div>
                          <label className="block text-sm text-gray-600 mb-1">Documents (RERA, Business ID, GST)</label>
                          <input
                            type="file"
                            name="documents"
                            onChange={handleSignupChange}
                            multiple
                            accept=".pdf,.jpg,.jpeg,.png"
                            className="w-full p-2 border border-gray-300 rounded-lg"
                          />
                        </div>
                        <div>
                          <label className="block text-sm text-gray-600 mb-1">Profile Photo / Company Logo</label>
                          <input
                            type="file"
                            name="profilePhoto"
                            onChange={handleSignupChange}
                            accept=".jpg,.jpeg,.png"
                            className="w-full p-2 border border-gray-300 rounded-lg"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="border-t pt-4">
                      <h4 className="font-medium mb-3">Business Information</h4>
                      <div className="space-y-3">
                        <input
                          type="text"
                          name="areasOfOperation"
                          placeholder="Areas of Operation"
                          value={signupData.areasOfOperation}
                          onChange={handleSignupChange}
                          className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#0056D2]"
                        />
                        <div>
                          <label className="block text-sm font-medium mb-2">Property Types</label>
                          <div className="flex gap-4">
                            {['residential', 'commercial', 'land'].map((type) => (
                              <label key={type} className="flex items-center gap-2">
                                <input
                                  type="checkbox"
                                  name="propertyTypes"
                                  value={type}
                                  checked={signupData.propertyTypes.includes(type)}
                                  onChange={handleSignupChange}
                                  className="w-4 h-4"
                                />
                                <span className="text-sm">{type.charAt(0).toUpperCase() + type.slice(1)}</span>
                              </label>
                            ))}
                          </div>
                        </div>
                        <select
                          name="specialization"
                          value={signupData.specialization}
                          onChange={handleSignupChange}
                          className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#0056D2]"
                        >
                          <option value="">Select Specialization</option>
                          <option value="rentals">Rentals</option>
                          <option value="sales">Sales</option>
                          <option value="luxury">Luxury</option>
                        </select>
                        <input
                          type="url"
                          name="website"
                          placeholder="Website / Social Links (Optional)"
                          value={signupData.website}
                          onChange={handleSignupChange}
                          className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#0056D2]"
                        />
                      </div>
                    </div>
                  </>
                )}

                <button
                  type="submit"
                  className="w-full bg-[#0056D2] text-white py-3 rounded-lg font-medium hover:bg-[#0056D2]/90 transition-colors"
                >
                  Create Account
                </button>
                <div className="text-center">
                  <span className="text-gray-600">Already have an account? </span>
                  <button
                    type="button"
                    onClick={() => setIsLogin(true)}
                    className="text-[#0056D2] hover:underline font-medium"
                  >
                    Login
                  </button>
                </div>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default AuthModal;