"use client"

import React, { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Separator } from '@/components/ui/separator'
import { Eye, EyeOff, Mail, Lock, User } from 'lucide-react'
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
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <Card className="w-full max-w-md border-border bg-white shadow-2xl">
        <CardHeader className="space-y-1">
          <CardTitle className="text-2xl font-bold text-center text-[#0056D2]">
            NAL India
          </CardTitle>
          <CardDescription className="text-center text-gray-600">
            Sign in to your account or create a new one
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs value={activeTab} onValueChange={(value: string) => setActiveTab(value as 'login' | 'signup')}>
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="login">Sign In</TabsTrigger>
              <TabsTrigger value="signup">Sign Up</TabsTrigger>
            </TabsList>
            
            <TabsContent value="login" className="space-y-4 mt-6">
              <form onSubmit={handleLoginSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="login-email">Email/Phone</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Input
                      id="login-email"
                      name="emailMobile"
                      type="text"
                      placeholder="Enter your email or phone"
                      value={loginData.emailMobile}
                      onChange={handleLoginChange}
                      className="pl-10"
                      required
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="login-password">Password</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Input
                      id="login-password"
                      name="password"
                      type={showPassword ? 'text' : 'password'}
                      placeholder="Enter your password"
                      value={loginData.password}
                      onChange={handleLoginChange}
                      className="pl-10 pr-10"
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
                
                <Button type="submit" className="w-full bg-[#0056D2] hover:bg-[#0056D2]/90">
                  Sign In
                </Button>
              </form>
            </TabsContent>
            
            <TabsContent value="signup" className="space-y-4 mt-6 max-h-96 overflow-y-auto">
              <form onSubmit={handleSignupSubmit} className="space-y-4">
                <div>
                  <Label className="block text-sm font-medium mb-3">I am a</Label>
                  <div className="grid grid-cols-4 gap-2">
                    {['buyer', 'seller', 'agent', 'admin'].map((role) => (
                      <button
                        key={role}
                        type="button"
                        onClick={() => setSignupData({ ...signupData, userRole: role })}
                        className={`py-2 px-3 rounded-lg text-sm font-medium transition-all ${
                          signupData.userRole === role
                            ? 'bg-[#0056D2] text-white shadow-md'
                            : 'border border-gray-300 text-gray-700 hover:border-[#0056D2] hover:text-[#0056D2]'
                        }`}
                      >
                        {role.charAt(0).toUpperCase() + role.slice(1)}
                      </button>
                    ))}
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="signup-name">Full Name</Label>
                  <div className="relative">
                    <User className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Input
                      id="signup-name"
                      name="fullName"
                      type="text"
                      placeholder="Enter your full name"
                      value={signupData.fullName}
                      onChange={handleSignupChange}
                      className="pl-10"
                      required
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="signup-email">Email</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Input
                      id="signup-email"
                      name="email"
                      type="email"
                      placeholder="Enter your email"
                      value={signupData.email}
                      onChange={handleSignupChange}
                      className="pl-10"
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
                  required
                />

                {signupData.userRole === 'agent' && (
                  <div>
                    <Label className="block text-sm font-medium mb-3">Do you belong to an Agency?</Label>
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
                    />
                    <Input
                      name="reraNumber"
                      placeholder="RERA Number / License ID"
                      value={signupData.reraNumber}
                      onChange={handleSignupChange}
                    />
                    <div className="grid grid-cols-2 gap-3">
                      <Input
                        name="experience"
                        type="number"
                        placeholder="Years of Experience"
                        value={signupData.experience}
                        onChange={handleSignupChange}
                        min="0"
                      />
                      <select
                        name="specialization"
                        value={signupData.specialization}
                        onChange={handleSignupChange}
                        className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0056D2] focus:border-transparent"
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
                    />
                    <Input
                      name="areasOfOperation"
                      placeholder="Areas of Operation"
                      value={signupData.areasOfOperation}
                      onChange={handleSignupChange}
                    />
                    
                    <div>
                      <Label className="block text-sm font-medium mb-2">Property Types</Label>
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
                        <Label className="block text-sm font-medium mb-1">Documents Upload</Label>
                        <input
                          type="file"
                          name="documents"
                          onChange={handleSignupChange}
                          multiple
                          accept=".pdf,.jpg,.jpeg,.png"
                          className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
                        />
                      </div>
                      <div>
                        <Label className="block text-sm font-medium mb-1">Profile Photo</Label>
                        <input
                          type="file"
                          name="profilePhoto"
                          onChange={handleSignupChange}
                          accept=".jpg,.jpeg,.png"
                          className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
                        />
                      </div>
                    </div>
                    
                    <Input
                      name="website"
                      type="url"
                      placeholder="Website / Social Links (Optional)"
                      value={signupData.website}
                      onChange={handleSignupChange}
                    />
                  </div>
                )}
                
                <div className="space-y-2">
                  <Label htmlFor="signup-password">Password</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Input
                      id="signup-password"
                      name="password"
                      type={showPassword ? 'text' : 'password'}
                      placeholder="Create a password"
                      value={signupData.password}
                      onChange={handleSignupChange}
                      className="pl-10 pr-10"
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
                  <Label htmlFor="confirm-password">Confirm Password</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Input
                      id="confirm-password"
                      name="confirmPassword"
                      type={showConfirmPassword ? 'text' : 'password'}
                      placeholder="Confirm your password"
                      value={signupData.confirmPassword}
                      onChange={handleSignupChange}
                      className="pl-10 pr-10"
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
                
                <Button type="submit" className="w-full bg-[#0056D2] hover:bg-[#0056D2]/90">
                  Create Account
                </Button>
              </form>
            </TabsContent>
          </Tabs>
          
          <div className="mt-6">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <Separator className="w-full" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-white px-2 text-gray-500">
                  Or continue with
                </span>
              </div>
            </div>
            
            <div className="mt-6">
              <Button
                variant="outline"
                onClick={() => handleSocialLogin('google')}
                className="w-full"
              >
                <svg className="mr-2 h-4 w-4" viewBox="0 0 24 24">
                  <path
                    fill="currentColor"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="currentColor"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="currentColor"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  />
                  <path
                    fill="currentColor"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  />
                </svg>
                Google
              </Button>
            </div>
          </div>
        </CardContent>
        
        <CardFooter className="flex flex-col space-y-2">
          <div className="text-sm text-center text-gray-600">
            {activeTab === 'login' ? (
              <>
                Don't have an account?{' '}
                <Button
                  variant="link"
                  className="p-0 h-auto font-normal text-[#0056D2]"
                  onClick={() => setActiveTab('signup')}
                >
                  Create Account
                </Button>
              </>
            ) : (
              <>
                Already have an account?{' '}
                <Button
                  variant="link"
                  className="p-0 h-auto font-normal text-[#0056D2]"
                  onClick={() => setActiveTab('login')}
                >
                  Sign In
                </Button>
              </>
            )}
          </div>
          
          {activeTab === 'login' && (
            <Button variant="link" className="p-0 h-auto text-sm font-normal text-[#0056D2]">
              Forgot your password?
            </Button>
          )}
        </CardFooter>
      </Card>
    </div>
  )
}

export default LoginPage