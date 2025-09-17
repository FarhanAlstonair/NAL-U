import { Button } from "../components/ui/button";
import { Crown, Check, Phone, MessageCircle } from "lucide-react";

export function PremiumPackages() {
  const packages = [
    {
      name: "FREE",
      price: "₹0",
      originalPrice: null,
      discount: null,
      features: [
        "View 5 Properties",
        "Basic Search",
        "Email Support",
        "Standard Listings",
        "Basic Property Details",
        "Save Favorites (Up to 5)",
        "Property Photos Gallery"

      ],
      recommended: false,
      buttonText: "Join Now",
      buttonVariant: "outline" as const
    },
    {
      name: "BASIC",
      price: "₹1599",
      originalPrice: "₹3198",
      discount: "50% Off",
      features: [
        "Contact 30 Owners",
        "Premium Properties Access",
        "Priority Support",
        "Advanced Filters",
        "Property Alerts",
        "Market Insights",
        "Verified Owner Details",
        "Price History & Trends"
      ],
      recommended: true,
      buttonText: "Join Now",
      buttonVariant: "default" as const
    },
    {
      name: "PRO",
      price: "₹2199",
      originalPrice: "₹4398",
      discount: "50% Off",
      features: [
        "Contact Unlimited Owners",
        "All Premium Properties",
        "24/7 Priority Support",
        "Advanced Analytics",
        "Property Alerts",
        "Market Insights",
        "Dedicated Relationship Manager",
        "Virtual Property Tours"
      ],
      recommended: false,
      buttonText: "Join Now",
      buttonVariant: "default" as const
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div style={{
        background: 'linear-gradient(to right, #2563eb, #14b8a6)',
        color: 'white',
        padding: '4rem 0'
      }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Crown className="w-8 h-8 text-yellow-400" />
            <h1 style={{ fontSize: '2.25rem', fontWeight: 'bold', color: 'white' }}>NAL Premium</h1>
          </div>
          <p style={{ fontSize: '1.25rem', marginBottom: '0.5rem', color: 'white', fontWeight: '600' }}>Pay Zero Commission | Save Time & Money</p>
          <p style={{ color: 'white', fontSize: '1.125rem' }}>Get access to premium properties and exclusive features</p>
        </div>
      </div>

      {/* Welcome Section */}
      <div className="bg-white py-12 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-3 text-gray-800">🎉 Welcome to NAL Premium Access!</h2>
          <p className="text-xl mb-6 text-gray-600">Unlock exclusive property deals and premium features</p>
          <div className="bg-blue-500 text-white px-6 py-3 rounded-full inline-block animate-pulse font-bold">
            ⏰ Hurry Up! Limited Time Offer - 50% OFF Ends Soon!
          </div>
        </div>
      </div>

      {/* Packages Section */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-3 gap-6">
          {packages.map((pkg, index) => (
            <div
              key={index}
              className={`relative bg-white rounded-lg shadow-lg p-4 flex flex-col h-full ${
                pkg.recommended ? 'ring-2 ring-blue-500 transform scale-105' : ''
              }`}
            >
              {pkg.recommended && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <span className="bg-blue-500 text-white px-4 py-1 rounded-full text-sm font-medium">
                    RECOMMENDED
                  </span>
                </div>
              )}
              
              <div className="text-center mb-4">
                <div className={`inline-block px-3 py-1 rounded text-sm font-medium mb-4 ${
                  pkg.name === 'FREE' ? 'bg-gray-100 text-gray-800' :
                  pkg.name === 'BASIC' ? 'bg-blue-100 text-blue-800' :
                  'bg-purple-100 text-purple-800'
                }`}>
                  {pkg.name}
                </div>
                
                <div className="mb-2">
                  <span className="text-3xl font-bold">{pkg.price}</span>
                  {pkg.originalPrice && (
                    <span className="text-gray-500 line-through ml-2">{pkg.originalPrice}</span>
                  )}
                </div>
                
                {pkg.discount && (
                  <div className="text-green-600 font-medium">{pkg.discount}</div>
                )}
              </div>

              <ul className="space-y-2 mb-6 flex-grow">
                {pkg.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-green-500 flex-shrink-0" />
                    <span className="text-sm text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto pt-3">
                <button
                  type="button"
                  style={{
                    width: '100%',
                    fontWeight: 'bold',
                    fontSize: '16px',
                    padding: '10px 20px',
                    border: '2px solid #2563eb',
                    color: '#2563eb',
                    backgroundColor: 'white',
                    borderRadius: '6px',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease'
                  }}
                  onMouseEnter={(e) => {
                    (e.target as HTMLButtonElement).style.backgroundColor = '#2563eb';
                    (e.target as HTMLButtonElement).style.color = 'white';
                  }}
                  onMouseLeave={(e) => {
                    (e.target as HTMLButtonElement).style.backgroundColor = 'white';
                    (e.target as HTMLButtonElement).style.color = '#2563eb';
                  }}
                  onClick={() => {
                    if (pkg.name === 'FREE') {
                      window.location.href = '/login';
                    } else {
                      localStorage.setItem('selectedPlan', JSON.stringify({
                        name: pkg.name,
                        price: pkg.price,
                        originalPrice: pkg.originalPrice
                      }));
                      window.location.href = '/login';
                    }
                  }}
                >
                  {pkg.buttonText}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Support Section */}
      <div className="bg-gray-800 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div 
              className="flex items-center gap-4 mb-4 md:mb-0 cursor-pointer hover:opacity-80 transition-opacity"
              onClick={() => {
                // Trigger chatbot by dispatching a custom event
                window.dispatchEvent(new CustomEvent('openChatbot'));
              }}
            >
              <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center">
                <MessageCircle className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-semibold">Any queries?</h3>
                <p className="text-gray-300">Our AI assistant is ready to guide you!</p>
              </div>
            </div>
            
            <div className="text-center">
              <p className="text-sm text-gray-300 mb-2">Contact us</p>
              <div className="bg-blue-600 text-white px-4 py-2 rounded-lg inline-block">
                <p className="font-bold text-lg">+91-9988776655</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* How it works */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-2xl font-bold text-center mb-12">How it works</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl font-bold text-blue-600">1</span>
            </div>
            <h3 className="font-semibold mb-2">Choose Your Plan</h3>
            <p className="text-gray-600">Select the premium package that suits your needs</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl font-bold text-blue-600">2</span>
            </div>
            <h3 className="font-semibold mb-2">Get Instant Access</h3>
            <p className="text-gray-600">Access premium properties and exclusive features immediately</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl font-bold text-blue-600">3</span>
            </div>
            <h3 className="font-semibold mb-2">Find Your Dream Home</h3>
            <p className="text-gray-600">Connect directly with owners and save on commission</p>
          </div>
        </div>
      </div>
    </div>
  );
}