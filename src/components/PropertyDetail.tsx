import React from "react";
import { useParams, useNavigate } from "react-router-dom";

const properties = [
  {
    id: 1,
    title: "Sattva Vasanta Skye",
    location: "Devanahalli, North Bangalore",
    beds: 3,
    baths: 2,
    area: "1,200 sq ft",
    price: "₹1.2 Cr",
    imageUrl: "/images/property1.jpg",
    badges: ["NAL Verified"],
    rating: "RIBL A+",
    urgent: false,
    description: "A beautiful home with modern amenities and spacious rooms."
  },
  {
    id: 2,
    title: "Prestige Lakeside Habitat",
    location: "Whitefield, Bangalore",
    beds: 4,
    baths: 3,
    area: "2,800 sq ft",
    price: "₹2.5 Cr",
    imageUrl: "/images/property2.jpg",
    badges: ["NAL Verified", "Urgent Sale"],
    rating: "RIBL A",
    urgent: true,
    description: "Luxurious lakeside living with all conveniences nearby."
  },
  {
    id: 3,
    title: "Godrej Meridien",
    location: "Sector 106, Gurgaon",
    beds: 2,
    baths: 2,
    area: "1,100 sq ft",
    price: "₹85 L",
    imageUrl: "/images/property3.jpg",
    badges: ["NAL Verified"],
    rating: "RIBL B+",
    urgent: false,
    description: "Comfortable and elegant living spaces in a prime location."
  },
  {
    id: 4,
    title: "Lodha Serenity",
    location: "Kolshet Road, Thane West",
    beds: 3,
    baths: 3,
    area: "1,800 sq ft",
    price: "₹2.8 Cr – ₹6.5 Cr",
    imageUrl: "/images/property4.jpg",
    badges: ["NAL Verified"],
    rating: "RIBL A+",
    urgent: false,
    description: "Serene environment with top-notch facilities."
  },
  {
    id: 5,
    title: "Modern Apartment",
    location: "Koramangala, Bangalore",
    beds: 3,
    baths: 2,
    area: "1,500 sq ft",
    price: "₹1.8 Cr",
    imageUrl: "/images/property5.jpg",
    badges: ["NAL Verified"],
    rating: "RIBL A",
    urgent: false,
    description: "Modern design with excellent connectivity."
  },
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
    description: "Spacious villa with beautiful interiors."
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
    description: "Convenient city living with modern amenities."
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
    description: "Exclusive penthouse with panoramic views."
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
    description: "Charming cottage in a quiet neighborhood."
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
    description: "Compact and efficient studio apartment."
  },
];

export function PropertyDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const propertyId = Number(id);
  const property = properties.find((p) => p.id === propertyId);

  if (!property) {
    return (
      <div className="max-w-4xl mx-auto p-8">
        <h2 className="text-2xl font-bold mb-4">Property Not Found</h2>
        <button
          onClick={() => navigate(-1)}
          className="mt-4 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Go Back
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto p-6 bg-white rounded-lg shadow-lg space-y-8">
      <button
        onClick={() => navigate(-1)}
        className="mb-4 text-gray-700 hover:text-gray-900 flex items-center space-x-2"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
        </svg>
        <span>Back to Properties</span>
      </button>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="relative">
          <img src={property.imageUrl} alt={property.title} className="w-full h-[400px] object-cover rounded-lg shadow" />
          <div className="absolute top-4 left-4 bg-black bg-opacity-50 text-white px-3 py-1 rounded flex items-center space-x-2 cursor-pointer">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14m0-4v4m0-4L9 9m6 1l-6 3m6-3v4m0 0L9 15" />
            </svg>
            <span>3D/360° Tour</span>
          </div>
          <div className="absolute top-4 right-4 bg-black bg-opacity-50 text-white px-3 py-1 rounded cursor-pointer">
            +53
          </div>
        </div>
        <div>
          <h1 className="text-4xl font-extrabold text-gray-900">{property.title}</h1>
          <p className="text-gray-600 mt-1">by Sattva Group</p>
          <p className="text-gray-700 mt-4 flex items-center space-x-2">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 12.414a2 2 0 10-2.828 2.828l4.243 4.243a8 8 0 1111.314-11.314z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <span>{property.location}</span>
          </p>
          <div className="mt-6 bg-gray-50 p-6 rounded-lg space-y-4">
            <div className="flex items-center space-x-4">
              <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-semibold">New Launch</span>
              <button className="text-gray-700 underline text-sm">RERA</button>
              <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-semibold">Possession: Dec 2027</span>
            </div>
            <div>
              <p className="text-3xl font-extrabold text-gray-900">₹83.47 L – ₹2.45 Cr</p>
              <p className="text-gray-600">₹8,500 - ₹12,000/sq.ft</p>
              <p className="text-gray-700 font-semibold mt-2">EMI from ₹41.4K</p>
            </div>
          </div>
        </div>
      </div>
      <p className="mt-8 text-purple-800 text-lg leading-relaxed">{property.description}</p>

      {/* New Sections */}
      <section className="bg-white p-6 rounded-lg shadow-lg">
        <h2 className="text-3xl font-bold mb-6 text-pink-700 border-b-4 border-pink-400 pb-2">Overview</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6 text-center text-gray-700">
          <div className="p-4 bg-gray-50 rounded-lg shadow">
            <svg xmlns="http://www.w3.org/2000/svg" className="mx-auto h-8 w-8 mb-2 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 10h18M3 6h18M3 14h18M3 18h18" />
            </svg>
            <p className="font-semibold text-lg">15.82 acres</p>
            <p className="text-sm text-gray-500">Project Area</p>
          </div>
          <div className="p-4 bg-gray-50 rounded-lg shadow">
            <svg xmlns="http://www.w3.org/2000/svg" className="mx-auto h-8 w-8 mb-2 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 10h16M4 14h16M4 18h16" />
            </svg>
            <p className="font-semibold text-lg">16 / 1077</p>
            <p className="text-sm text-gray-500">Buildings/Units</p>
          </div>
          <div className="p-4 bg-gray-50 rounded-lg shadow">
            <svg xmlns="http://www.w3.org/2000/svg" className="mx-auto h-8 w-8 mb-2 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <rect width="20" height="12" x="2" y="6" rx="2" ry="2" />
            </svg>
            <p className="font-semibold text-lg">731–2254 sq.ft</p>
            <p className="text-sm text-gray-500">Sizes (SBA)</p>
          </div>
          <div className="p-4 bg-gray-50 rounded-lg shadow">
            <svg xmlns="http://www.w3.org/2000/svg" className="mx-auto h-8 w-8 mb-2 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 10h18M3 6h18M3 14h18M3 18h18" />
            </svg>
            <p className="font-semibold text-lg">1/2/3/4 BHK</p>
            <p className="text-sm text-gray-500">Configurations</p>
          </div>
          <div className="p-4 bg-gray-50 rounded-lg shadow">
            <svg xmlns="http://www.w3.org/2000/svg" className="mx-auto h-8 w-8 mb-2 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M8 7v6a4 4 0 008 0V7" />
            </svg>
            <p className="font-semibold text-lg">Apr 2024</p>
            <p className="text-sm text-gray-500">Launch</p>
          </div>
          <div className="p-4 bg-gray-50 rounded-lg shadow">
            <svg xmlns="http://www.w3.org/2000/svg" className="mx-auto h-8 w-8 mb-2 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
            <p className="font-semibold text-lg">Dec 2027</p>
            <p className="text-sm text-gray-500">Possession</p>
          </div>
        </div>
        <p className="mt-6 text-gray-700 leading-relaxed text-lg">
          Experience luxury living in this meticulously designed residential project located strategically on Bellary Road with direct connectivity to the International Airport. This premium development offers world-class amenities, sustainable features like rainwater harvesting and solar heating, and modern living spaces designed for the discerning homebuyer seeking both comfort and convenience.
        </p>
      </section>

      <section className="bg-white p-6 rounded-lg shadow-lg mt-8">
        <h2 className="text-3xl font-bold mb-6 text-pink-700 border-b-4 border-pink-400 pb-2">Key Highlights</h2>
        <ul className="list-disc list-inside text-gray-700 space-y-2">
          <li>Prime location with excellent connectivity</li>
          <li>Modern amenities and world-class facilities</li>
          <li>Sustainable and eco-friendly design</li>
          <li>High-quality construction with premium materials</li>
          <li>24/7 security and maintenance services</li>
        </ul>
      </section>

      <section className="bg-white p-6 rounded-lg shadow-lg mt-8">
        <h2 className="text-3xl font-bold mb-6 text-pink-700 border-b-4 border-pink-400 pb-2">Amenities & Facilities</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          <div className="flex items-center space-x-2">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
            <span className="text-gray-700">Swimming Pool</span>
          </div>
          <div className="flex items-center space-x-2">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
            <span className="text-gray-700">Gym</span>
          </div>
          <div className="flex items-center space-x-2">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
            <span className="text-gray-700">Garden</span>
          </div>
          <div className="flex items-center space-x-2">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
            <span className="text-gray-700">24/7 Security</span>
          </div>
          <div className="flex items-center space-x-2">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
            <span className="text-gray-700">Parking</span>
          </div>
          <div className="flex items-center space-x-2">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
            <span className="text-gray-700">Power Backup</span>
          </div>
        </div>
      </section>

      <section className="bg-white p-6 rounded-lg shadow-lg mt-8">
        <h2 className="text-3xl font-bold mb-6 text-pink-700 border-b-4 border-pink-400 pb-2">Location & Connectivity</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h3 className="text-xl font-semibold mb-4">Nearby Places</h3>
            <ul className="list-disc list-inside text-gray-700 space-y-1">
              <li>Shopping Malls</li>
              <li>Metro Station</li>
              <li>Schools & Colleges</li>
              <li>Hospitals</li>
              <li>Restaurants</li>
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-semibold mb-4">Connectivity</h3>
            <ul className="list-disc list-inside text-gray-700 space-y-1">
              <li>5 km from International Airport</li>
              <li>2 km from Metro Station</li>
              <li>Direct access to major highways</li>
              <li>Close to shopping malls and entertainment hubs</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-white p-6 rounded-lg shadow-lg mt-8">
        <h2 className="text-3xl font-bold mb-6 text-pink-700 border-b-4 border-pink-400 pb-2">Floor Plans</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="text-center">
            <img src="https://via.placeholder.com/400x300?text=Floor+Plan+1" alt="Floor Plan 1" className="w-full h-48 object-cover rounded-lg shadow" />
            <p className="mt-2 text-gray-700">Ground Floor Plan</p>
          </div>
          <div className="text-center">
            <img src="https://via.placeholder.com/400x300?text=Floor+Plan+2" alt="Floor Plan 2" className="w-full h-48 object-cover rounded-lg shadow" />
            <p className="mt-2 text-gray-700">First Floor Plan</p>
          </div>
        </div>
      </section>

      <section className="bg-white p-6 rounded-lg shadow-lg mt-8">
        <h2 className="text-3xl font-bold mb-6 text-pink-700 border-b-4 border-pink-400 pb-2">Contact Sales Team</h2>
        <form className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-700 font-semibold mb-2">Name</label>
              <input type="text" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500" placeholder="Your Name" />
            </div>
            <div>
              <label className="block text-gray-700 font-semibold mb-2">Email</label>
              <input type="email" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500" placeholder="Your Email" />
            </div>
          </div>
          <div>
            <label className="block text-gray-700 font-semibold mb-2">Phone</label>
            <input type="tel" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500" placeholder="Your Phone Number" />
          </div>
          <div>
            <label className="block text-gray-700 font-semibold mb-2">Message</label>
            <textarea className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500" rows={4} placeholder="Your Message"></textarea>
          </div>
          <button type="submit" className="bg-pink-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-pink-700 transition">
            Send Message
          </button>
        </form>
      </section>
    </div>
  );
}
