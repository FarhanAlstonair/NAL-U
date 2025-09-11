import React, { useState } from 'react';
import { MapPin, Search } from 'lucide-react';

interface AddressAutocompleteProps {
  value: string;
  onChange: (address: string) => void;
  onLocationSelect?: (location: { lat: number; lng: number; address: string }) => void;
  placeholder?: string;
}

const mockAddresses = [
  { address: 'Koramangala, Bangalore, Karnataka', lat: 12.9352, lng: 77.6245 },
  { address: 'Whitefield, Bangalore, Karnataka', lat: 12.9698, lng: 77.7500 },
  { address: 'Indiranagar, Bangalore, Karnataka', lat: 12.9784, lng: 77.6408 },
  { address: 'HSR Layout, Bangalore, Karnataka', lat: 12.9116, lng: 77.6370 },
  { address: 'Electronic City, Bangalore, Karnataka', lat: 12.8456, lng: 77.6603 }
];

export const AddressAutocomplete: React.FC<AddressAutocompleteProps> = ({
  value,
  onChange,
  onLocationSelect,
  placeholder = "Enter property address..."
}) => {
  const [suggestions, setSuggestions] = useState<typeof mockAddresses>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const inputValue = e.target.value;
    onChange(inputValue);

    if (inputValue.length > 2) {
      const filtered = mockAddresses.filter(addr =>
        addr.address.toLowerCase().includes(inputValue.toLowerCase())
      );
      setSuggestions(filtered);
      setShowSuggestions(true);
    } else {
      setShowSuggestions(false);
    }
  };

  const handleSuggestionClick = (suggestion: typeof mockAddresses[0]) => {
    onChange(suggestion.address);
    setShowSuggestions(false);
    if (onLocationSelect) {
      onLocationSelect({
        lat: suggestion.lat,
        lng: suggestion.lng,
        address: suggestion.address
      });
    }
  };

  return (
    <div className="relative">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
        <input
          type="text"
          value={value}
          onChange={handleInputChange}
          placeholder={placeholder}
          className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#2B256D] focus:border-transparent"
          onFocus={() => value.length > 2 && setShowSuggestions(true)}
          onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
        />
      </div>

      {showSuggestions && suggestions.length > 0 && (
        <div className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg max-h-60 overflow-y-auto">
          {suggestions.map((suggestion, index) => (
            <button
              key={index}
              type="button"
              className="w-full px-4 py-3 text-left hover:bg-gray-50 flex items-center border-b border-gray-100 last:border-b-0"
              onClick={() => handleSuggestionClick(suggestion)}
            >
              <MapPin className="w-4 h-4 mr-3 text-gray-400" />
              <span className="text-gray-900">{suggestion.address}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};