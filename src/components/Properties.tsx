import React from "react";
import { useNavigate } from "react-router-dom";

const properties = [
  {
    id: 6,
    title: "Elegant Villa",
    location: "Whitefield, Bangalore",
    beds: 4,
    baths: 4,
    area: "3,000 sq ft",
    price: "₹3.5 Cr",
    imageUrl: "/images/property6.jpg",
    badges: ["NAL Verified"],
    rating: "RIBL A+",
    urgent: false,
  },
  {
    id: 7,
    title: "City Center Apartment",
    location: "MG Road, Bangalore",
    beds: 2,
    baths: 2,
    area: "1,200 sq ft",
    price: "₹1.1 Cr",
    imageUrl: "/images/property7.jpg",
    badges: ["NAL Verified"],
    rating: "RIBL B+",
    urgent: false,
  },
  {
    id: 8,
    title: "Luxury Penthouse",
    location: "Koramangala, Bangalore",
    beds: 3,
    baths: 3,
    area: "2,500 sq ft",
    price: "₹4.2 Cr",
    imageUrl: "/images/property8.jpg",
    badges: ["NAL Verified", "Urgent Sale"],
    rating: "RIBL A",
    urgent: true,
  },
  {
    id: 9,
    title: "Cozy Cottage",
    location: "Indiranagar, Bangalore",
    beds: 2,
    baths: 1,
    area: "900 sq ft",
    price: "₹75 L",
    imageUrl: "/images/property9.jpg",
    badges: ["NAL Verified"],
    rating: "RIBL B",
    urgent: false,
  },
  {
    id: 10,
    title: "Modern Studio",
    location: "HSR Layout, Bangalore",
    beds: 1,
    baths: 1,
    area: "600 sq ft",
    price: "₹50 L",
    imageUrl: "/images/property10.jpg",
    badges: ["NAL Verified"],
    rating: "RIBL A",
    urgent: false,
  },
];

export function Properties() {
  const navigate = useNavigate();

  const handleViewMore = (id: number) => {
    navigate(`/property/${id}`);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <h2 className="text-3xl font-bold mb-6">Properties</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
        {properties.map((property) => (
          <div key={property.id} className="bg-white rounded-lg shadow-md overflow-hidden relative">
            <div className="relative">
              <img src={property.imageUrl} alt={property.title} className="w-full h-48 object-cover" />
              <div className="absolute top-2 left-2 bg-teal-500 text-white text-xs px-2 py-1 rounded">
                {property.badges[0]}
              </div>
              {property.urgent && (
                <div className="absolute top-2 left-20 bg-red-600 text-white text-xs px-2 py-1 rounded">
                  Urgent Sale
                </div>
              )}
              <div className="absolute top-2 right-2 bg-white text-xs px-2 py-1 rounded shadow">
                {property.rating}
              </div>
              <button
                className="absolute bottom-2 right-2 bg-white p-2 rounded-full shadow hover:bg-gray-100 z-50"
                aria-label="Favorite"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5 text-gray-600"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
                </svg>
              </button>
            </div>
            <div className="p-4">
              <h3 className="text-lg font-semibold">{property.title}</h3>
              <p className="text-gray-600 text-sm">{property.location}</p>
              <div className="flex items-center space-x-4 mt-2 text-gray-600 text-sm">
                <div className="flex items-center space-x-1">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-4 w-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7v10M16 7v10M12 7v10" />
                  </svg>
                  <span>{property.beds} Beds</span>
                </div>
                <div className="flex items-center space-x-1">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-4 w-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M3 14h18" />
                  </svg>
                  <span>{property.baths} Baths</span>
                </div>
                <div className="flex items-center space-x-1">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-4 w-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 12h16" />
                  </svg>
                  <span>{property.area}</span>
                </div>
              </div>
              <div className="mt-3 text-blue-700 font-semibold">{property.price}</div>
              <button
                onClick={() => handleViewMore(property.id)}
                className="mt-4 w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 z-50"
              >
                View More
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
