"use client"

import React, { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Separator } from '@/components/ui/separator'
import { Eye, EyeOff, Mail, Lock, User, ShoppingCart, Home, UserCheck, Shield } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const LoginPage: React.FC = () => {
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState<'login' | 'signup'>('login')
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [loginData, setLoginData] = useState({ emailMobile: '', password: '' })
  const [signupData, setSignupData] = useState({
    userRole: '', fullName: '', email: '', mobile: '', password: '', confirmPassword: '',
    hasAgency: '', agencyName: '', reraNumber: '', experience: '', officeAddress: '',
    documents: null as FileList | null, profilePhoto: null as FileList | null, areasOfOperation: '', propertyTypes: [] as string[],
    specialization: '', website: ''
  })

  const handleLoginChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setLoginData({ ...loginData, [e.target.name]: e.target.value })
  }

  const handleSignupChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target
    const target = e.target as HTMLInputElement
    
    if (type === 'file') {
      setSignupData({ ...signupData, [name]: target.files })
    } else if (type === 'checkbox' && name === 'propertyTypes') {
      const updatedTypes = target.checked 
        ? [...signupData.propertyTypes, value]
        : signupData.propertyTypes.filter((type: string) => type !== value)
      setSignupData({ ...signupData, propertyTypes: updatedTypes })
    } else {
      setSignupData({ ...signupData, [name]: value })
    }
  }

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const response = await fetch('http://127.0.0.1:8000/api/login/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email_mobile: loginData.emailMobile,
          password: loginData.password
        })
      })
      const data = await response.json()
      if (response.ok) {
        localStorage.setItem('token', data.tokens.access)
        localStorage.setItem('user', JSON.stringify(data.user))
        
        // Redirect based on user role
        const userRole = data.user.user_role
        if (userRole === 'agent') {
          navigate('/agent/dashboard')
        } else if (userRole === 'seller') {
          navigate('/seller/dashboard')
        } else if (userRole === 'admin') {
          navigate('/admin/dashboard')
        } else if (userRole === 'buyer') {
          navigate('/buyer/dashboard')
        } else {
          navigate('/')
        }
      } else {
        alert(data.email_mobile?.[0] || data.password?.[0] || 'Login failed')
      }
    } catch (error) {
      alert('Network error. Make sure Django server is running.')
    }
  }

  const handleSignupSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (signupData.password !== signupData.confirmPassword) {
      alert('Passwords do not match')
      return
    }
    try {
      const response = await fetch('http://127.0.0.1:8000/api/register/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username: signupData.email,
          email: signupData.email,
          password: signupData.password,
          confirm_password: signupData.confirmPassword,
          first_name: signupData.fullName.split(' ')[0],
          last_name: signupData.fullName.split(' ').slice(1).join(' '),
          mobile: signupData.mobile,
          user_role: signupData.userRole,
          has_agency: signupData.hasAgency,
          agency_name: signupData.agencyName,
          rera_number: signupData.reraNumber,
          experience: signupData.experience ? parseInt(signupData.experience) : null,
          specialization: signupData.specialization,
          office_address: signupData.officeAddress,
          areas_of_operation: signupData.areasOfOperation,
          property_types: signupData.propertyTypes,
          website: signupData.website
        })
      })
      const data = await response.json()
      if (response.ok) {
        localStorage.setItem('token', data.tokens.access)
        localStorage.setItem('user', JSON.stringify(data.user))
        
        // Redirect based on user role after signup
        const userRole = signupData.userRole
        if (userRole === 'agent') {
          navigate('/agent/dashboard')
        } else if (userRole === 'seller') {
          navigate('/seller/dashboard')
        } else if (userRole === 'admin') {
          navigate('/admin/dashboard')
        } else if (userRole === 'buyer') {
          navigate('/buyer/dashboard')
        } else {
          navigate('/')
        }
      } else {
        alert(Object.values(data)[0] || 'Registration failed')
      }
    } catch (error) {
      alert('Network error. Make sure Django server is running.')
    }
  }

  const handleSocialLogin = (provider: string) => {
    navigate('/')
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl h-[550px] overflow-hidden">
        <div className="flex h-full">
          {/* Left Panel - Brand/Message */}
          <div className="hidden md:flex md:w-1/2 bg-gradient-to-br from-[#0056D2] via-[#0056D2]/90 to-[#00BFA6] p-6 flex-col justify-center text-white relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-10 left-10 w-32 h-32 border border-white/20 rounded-full"></div>
              <div className="absolute bottom-20 right-10 w-24 h-24 border border-white/20 rounded-full"></div>
              <div className="absolute top-1/2 left-1/4 w-16 h-16 border border-white/20 rounded-full"></div>
            </div>
            
            <div className="relative z-10">
              {/* Logo */}
              <div className="mb-8 cursor-pointer" onClick={() => navigate('/')}>
                <img src="/src/assets/logo.jpg" alt="NAL India" className="h-12 w-auto mb-4" />
                <h1 className="text-3xl font-bold">NAL India</h1>
              </div>
              
              {/* Main Message */}
              <div className="mb-8">
                <h2 className="text-2xl font-semibold mb-4 leading-tight">
                  Find with Confidence,<br />Invest with Trust.
                </h2>
                <p className="text-lg text-white/90 mb-8">
                  NAL India ensures every property is verified, secure, and future-ready.
                </p>
              </div>
              
              {/* Feature Highlights */}
              <div className="space-y-4">
                {[
                  'Verified Properties',
                  'Trusted Agents', 
                  'Transparent Deals'
                ].map((feature, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <div className="bg-white/20 rounded-full p-1">
                      <svg className="h-4 w-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-white/90">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          {/* Right Panel - Form Section */}
          <div className="w-full md:w-1/2 p-6 flex flex-col justify-center">
            <div className="w-full max-w-md mx-auto">
              {/* Mobile Logo */}
              <div className="md:hidden mb-8 text-center cursor-pointer" onClick={() => navigate('/')}>
                <img src="/src/assets/logo.jpg" alt="NAL India" className="h-10 w-auto mx-auto mb-2" />
                <h1 className="text-2xl font-bold text-[#0056D2]">NAL India</h1>
              </div>
              <Tabs value={activeTab} onValueChange={(value: string) => setActiveTab(value as 'login' | 'signup')} className="w-full">

            
                <TabsContent value="login" className="space-y-6">
                  <div className="text-center mb-6">
                    <h2 className="text-2xl font-semibold text-gray-900 mb-2">Welcome Back</h2>
                    <p className="text-gray-600">Sign in to your account to continue</p>
                  </div>
                  <form onSubmit={handleLoginSubmit} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="login-email" className="text-sm font-medium text-gray-700">Email / Mobile Number</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                        <Input
                          id="login-email"
                          name="emailMobile"
                          type="text"
                          placeholder="Enter your email or mobile number"
                          value={loginData.emailMobile}
                          onChange={handleLoginChange}
                          className="pl-10 h-12 border-gray-300 focus:border-[#0056D2] focus:ring-[#0056D2]"
                          required
                        />
                  </div>
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="login-password" className="text-sm font-medium text-gray-700">Password</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                        <Input
                          id="login-password"
                          name="password"
                          type={showPassword ? 'text' : 'password'}
                          placeholder="Enter your password"
                          value={loginData.password}
                          onChange={handleLoginChange}
                          className="pl-10 pr-10 h-12 border-gray-300 focus:border-[#0056D2] focus:ring-[#0056D2]"
                          required
                        />
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4 text-gray-400" />
                      ) : (
                        <Eye className="h-4 w-4 text-gray-400" />
                      )}
                    </Button>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <input
                          id="remember-me"
                          type="checkbox"
                          className="h-4 w-4 text-[#0056D2] border-gray-300 rounded focus:ring-[#0056D2]"
                        />
                        <Label htmlFor="remember-me" className="ml-2 text-sm text-gray-600">Remember me</Label>
                      </div>
                      <Button variant="link" className="p-0 h-auto text-sm text-[#0056D2] hover:text-[#0056D2]/80">
                        Forgot Password?
                      </Button>
                    </div>
                    
                    <Button type="submit" className="w-full h-12 bg-[#0056D2] hover:bg-[#0056D2]/90 text-white font-medium rounded-lg">
                      Sign In
                    </Button>
                    
                    <div className="text-center">
                      <Button variant="link" className="text-sm text-[#0056D2] hover:text-[#0056D2]/80">
                        Login with OTP
                      </Button>
                    </div>
                  </form>
            </TabsContent>
            
                <TabsContent value="signup" className="space-y-6">
                  <div className="text-center mb-6">
                    <h2 className="text-2xl font-semibold text-gray-900 mb-2">Create Account</h2>
                    <p className="text-gray-600">Join NAL India to get started</p>
                  </div>
                  
                  <div className="max-h-[400px] overflow-y-auto pr-2">
                    <form onSubmit={handleSignupSubmit} className="space-y-4">
                      <div>
                        <Label className="block text-sm font-medium text-gray-700 mb-3">I am a</Label>
                        <div className="grid grid-cols-4 gap-2">
                          {[
                            { role: 'buyer', icon: ShoppingCart, color: 'text-green-500' },
                            { role: 'seller', icon: Home, color: 'text-blue-500' },
                            { role: 'agent', icon: UserCheck, color: 'text-purple-500' },
                            { role: 'admin', icon: Shield, color: 'text-red-500' }
                          ].map(({ role, icon: Icon, color }) => (
                            <button
                              key={role}
                              type="button"
                              onClick={() => setSignupData({ ...signupData, userRole: role })}
                              className={`py-2 px-2 rounded-lg text-xs font-medium transition-all flex flex-col items-center gap-1 ${
                                signupData.userRole === role
                                  ? 'bg-[#0056D2] text-white shadow-md'
                                  : 'border border-gray-300 text-gray-700 hover:border-[#0056D2] hover:text-[#0056D2]'
                              }`}
                            >
                              <Icon className={`h-4 w-4 ${signupData.userRole === role ? 'text-white' : color}`} />
                              {role.charAt(0).toUpperCase() + role.slice(1)}
                            </button>
                          ))}
                        </div>
                      </div>
                
                      <div className="space-y-2">
                        <Label htmlFor="signup-name" className="text-sm font-medium text-gray-700">Full Name</Label>
                  <div className="relative">
                    <User className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                          <Input
                            id="signup-name"
                            name="fullName"
                            type="text"
                            placeholder="Enter your full name"
                            value={signupData.fullName}
                            onChange={handleSignupChange}
                            className="pl-10 h-12 border-gray-300 focus:border-[#0056D2] focus:ring-[#0056D2]"
                            required
                          />
                  </div>
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="signup-email" className="text-sm font-medium text-gray-700">Email</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                          <Input
                            id="signup-email"
                            name="email"
                            type="email"
                            placeholder="Enter your email"
                            value={signupData.email}
                            onChange={handleSignupChange}
                            className="pl-10 h-12 border-gray-300 focus:border-[#0056D2] focus:ring-[#0056D2]"
                            required
                          />
                  </div>
                      </div>

                      <Input
                        name="mobile"
                        type="tel"
                        placeholder="Mobile Number"
                        value={signupData.mobile}
                        onChange={handleSignupChange}
                        className="h-12 border-gray-300 focus:border-[#0056D2] focus:ring-[#0056D2]"
                        required
                      />

                      {signupData.userRole === 'agent' && (
                        <div>
                          <Label className="block text-sm font-medium text-gray-700 mb-3">Do you belong to an Agency?</Label>
                          <div className="grid grid-cols-2 gap-2">
                            {['yes', 'no'].map((option) => (
                              <button
                                key={option}
                                type="button"
                                onClick={() => setSignupData({ ...signupData, hasAgency: option })}
                                className={`py-2 px-4 rounded-lg text-sm font-medium transition-all ${
                                  signupData.hasAgency === option
                                    ? 'bg-[#0056D2] text-white shadow-md'
                                    : 'border border-gray-300 text-gray-700 hover:border-[#0056D2] hover:text-[#0056D2]'
                                }`}
                              >
                                {option.charAt(0).toUpperCase() + option.slice(1)}
                              </button>
                            ))}
                          </div>
                        </div>
                      )}

                      {signupData.userRole === 'agent' && signupData.hasAgency === 'yes' && (
                        <div className="space-y-4 pt-4 border-t border-gray-200">
                          <h4 className="font-semibold text-gray-900">Professional Details</h4>
                          <Input
                            name="agencyName"
                            placeholder="Agency / Company Name"
                            value={signupData.agencyName}
                            onChange={handleSignupChange}
                            className="h-12 border-gray-300 focus:border-[#0056D2] focus:ring-[#0056D2]"
                          />
                          <Input
                            name="reraNumber"
                            placeholder="RERA Number / License ID"
                            value={signupData.reraNumber}
                            onChange={handleSignupChange}
                            className="h-12 border-gray-300 focus:border-[#0056D2] focus:ring-[#0056D2]"
                          />
                          <div className="grid grid-cols-2 gap-3">
                            <Input
                              name="experience"
                              type="number"
                              placeholder="Years of Experience"
                              value={signupData.experience}
                              onChange={handleSignupChange}
                              className="h-12 border-gray-300 focus:border-[#0056D2] focus:ring-[#0056D2]"
                              min="0"
                            />
                            <select
                              name="specialization"
                              value={signupData.specialization}
                              onChange={handleSignupChange}
                              className="h-12 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0056D2] focus:border-transparent"
                            >
                              <option value="">Specialization</option>
                              <option value="rentals">Rentals</option>
                              <option value="sales">Sales</option>
                              <option value="luxury">Luxury</option>
                            </select>
                          </div>
                          <Input
                            name="officeAddress"
                            placeholder="Office Address / City"
                            value={signupData.officeAddress}
                            onChange={handleSignupChange}
                            className="h-12 border-gray-300 focus:border-[#0056D2] focus:ring-[#0056D2]"
                          />
                          <Input
                            name="areasOfOperation"
                            placeholder="Areas of Operation"
                            value={signupData.areasOfOperation}
                            onChange={handleSignupChange}
                            className="h-12 border-gray-300 focus:border-[#0056D2] focus:ring-[#0056D2]"
                          />
                    
                          <div>
                            <Label className="block text-sm font-medium text-gray-700 mb-2">Property Types</Label>
                            <div className="flex gap-4">
                              {['residential', 'commercial', 'land'].map((type) => (
                                <label key={type} className="flex items-center gap-2 cursor-pointer">
                                  <input
                                    type="checkbox"
                                    name="propertyTypes"
                                    value={type}
                                    checked={signupData.propertyTypes.includes(type as string)}
                                    onChange={handleSignupChange}
                                    className="w-4 h-4 text-[#0056D2] border-gray-300 rounded focus:ring-[#0056D2]"
                                  />
                                  <span className="text-sm text-gray-700">{type.charAt(0).toUpperCase() + type.slice(1)}</span>
                                </label>
                              ))}
                            </div>
                          </div>
                    
                          <div className="grid grid-cols-1 gap-3">
                            <div>
                              <Label className="block text-sm font-medium text-gray-700 mb-1">Documents Upload</Label>
                              <input
                                type="file"
                                name="documents"
                                onChange={handleSignupChange}
                                multiple
                                accept=".pdf,.jpg,.jpeg,.png"
                                className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm h-12"
                              />
                            </div>
                            <div>
                              <Label className="block text-sm font-medium text-gray-700 mb-1">Profile Photo</Label>
                              <input
                                type="file"
                                name="profilePhoto"
                                onChange={handleSignupChange}
                                accept=".jpg,.jpeg,.png"
                                className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm h-12"
                              />
                            </div>
                          </div>
                    
                          <Input
                            name="website"
                            type="url"
                            placeholder="Website / Social Links (Optional)"
                            value={signupData.website}
                            onChange={handleSignupChange}
                            className="h-12 border-gray-300 focus:border-[#0056D2] focus:ring-[#0056D2]"
                          />
                        </div>
                      )}
                
                      <div className="space-y-2">
                        <Label htmlFor="signup-password" className="text-sm font-medium text-gray-700">Password</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                          <Input
                            id="signup-password"
                            name="password"
                            type={showPassword ? 'text' : 'password'}
                            placeholder="Create a password"
                            value={signupData.password}
                            onChange={handleSignupChange}
                            className="pl-10 pr-10 h-12 border-gray-300 focus:border-[#0056D2] focus:ring-[#0056D2]"
                            required
                          />
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4 text-gray-400" />
                      ) : (
                        <Eye className="h-4 w-4 text-gray-400" />
                      )}
                    </Button>
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="confirm-password" className="text-sm font-medium text-gray-700">Confirm Password</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                          <Input
                            id="confirm-password"
                            name="confirmPassword"
                            type={showConfirmPassword ? 'text' : 'password'}
                            placeholder="Confirm your password"
                            value={signupData.confirmPassword}
                            onChange={handleSignupChange}
                            className="pl-10 pr-10 h-12 border-gray-300 focus:border-[#0056D2] focus:ring-[#0056D2]"
                            required
                          />
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    >
                      {showConfirmPassword ? (
                        <EyeOff className="h-4 w-4 text-gray-400" />
                      ) : (
                        <Eye className="h-4 w-4 text-gray-400" />
                      )}
                    </Button>
                        </div>
                      </div>
                      
                      <Button type="submit" className="w-full h-12 bg-[#0056D2] hover:bg-[#0056D2]/90 text-white font-medium rounded-lg">
                        Sign Up
                      </Button>
                    </form>
                  </div>
                </TabsContent>
              </Tabs>
          
              
              {/* Switch between Login/Signup */}
              <div className="text-center mt-6">
                <p className="text-sm text-gray-600">
                  {activeTab === 'login' ? (
                    <>
                      Don't have an account?{' '}
                      <Button
                        variant="link"
                        className="p-0 h-auto font-medium text-[#0056D2] hover:text-[#0056D2]/80"
                        onClick={() => setActiveTab('signup')}
                      >
                        Sign up
                      </Button>
                    </>
                  ) : (
                    <>
                      Already have an account?{' '}
                      <Button
                        variant="link"
                        className="p-0 h-auto font-medium text-[#0056D2] hover:text-[#0056D2]/80"
                        onClick={() => setActiveTab('login')}
                      >
                        Sign in
                      </Button>
                    </>
                  )}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default LoginPage