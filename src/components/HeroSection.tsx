import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "./ui/button";
import { Search, MapPin, Navigation, Home, Calculator, Building } from "lucide-react";

export function HeroSection() {
  const navigate = useNavigate();

  const handleCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const { latitude, longitude } = position.coords;
          try {
            // Use Nominatim for reverse geocoding (free)
            const response = await fetch(
              `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}&zoom=10&addressdetails=1`
            );
            const data = await response.json();
            const city = data.address?.city || data.address?.town || data.address?.village || 'Unknown';
            navigate(`/properties?city=${city.toLowerCase()}`);
          } catch (error) {
            console.error('Error getting location:', error);
            // Fallback to a default city or show error
            navigate('/properties');
          }
        },
        (error) => {
          console.error('Geolocation error:', error);
          // Handle geolocation error (user denied permission, etc.)
          alert('Unable to get your location. Please allow location access or search manually.');
        }
      );
    } else {
      alert('Geolocation is not supported by this browser.');
    }
  };

  const quickActions = [
    { icon: Home, label: "Post Property Free", color: "bg-[#00BFA6]" },
    { icon: Calculator, label: "EMI Calculator", color: "bg-[#0056D2]" },
    { icon: Building, label: "Valuation", color: "bg-purple-600" },
  ];

  return (
    <section
      className="relative min-h-[82vh] py-24 lg:py-32 bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage: `linear-gradient(rgba(0, 86, 210, 0.7), rgba(0, 191, 166, 0.7)), url('https://images.unsplash.com/photo-1564013799919-ab600027ffc6?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')`
      }}
    >
      <div className="absolute inset-0 bg-black/20"></div>
      <div className="relative w-full px-4 sm:px-6 lg:px-8">
          <div className="text-center -mt-12 mb-8 lg:mb-12">
            <p className="text-5xl lg:text-6xl xl:text-7xl 2xl:text-8xl text-white/90 max-w-6xl mx-auto font-semibold">
              Explore verified properties with trust, transparency, and technology
            </p>
          </div>

        {/* Smart Search Bar */}
        <div className="w-full max-w-4xl mx-auto flex justify-center">
          <div className="w-full max-w-3xl">
            <div className="mt-1">
              <div className="bg-white/20 backdrop-blur-md rounded-lg shadow-xl p-4 border border-white/30">
                <div className="flex gap-3 items-center">
                  <div className="relative flex-1">
                    <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-500" />
                    <input
                      placeholder="Search by city, locality, or project name..."
                      className="pl-10 h-10 text-sm bg-white border-0 text-gray-900 placeholder:text-gray-500 w-full rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#0056D2]"
                    />
                  </div>
                  <Button
                    variant="outline"
                    className="h-10 px-4 bg-white/10 border-white/30 text-white hover:bg-white/20 flex items-center text-sm"
                    onClick={handleCurrentLocation}
                  >
                    <Navigation className="w-3 h-3 mr-1" />
                    Current Location
                  </Button>
                  <Button className="bg-[#0056D2] hover:bg-[#0056D2]/90 h-10 px-6 flex items-center text-sm">
                    <Search className="w-3 h-3 mr-1" />
                    Search
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Action Buttons */}
        <div className="mt-4 grid grid-cols-3 gap-3 w-full max-w-3xl mx-auto">
          {quickActions.map((action, index) => (
            <Button
              key={index}
              variant="outline"
              className={`${action.color} hover:${action.color}/90 text-white border-white/20 h-12 flex-col space-y-1`}
              onClick={() => {
                if (action.label === "Post Property Free") {
                  navigate('/list-property');
                } else if (action.label === "EMI Calculator") {
                  navigate('/emi-calculator');
                } else if (action.label === "Valuation") {
                  navigate('/emi-calculator?tab=valuation');
                }
              }}
            >
              <action.icon className="w-4 h-4" />
              <span className="text-xs">{action.label}</span>
            </Button>
          ))}
        </div>
      </div>
      

    </section>
  );
}
