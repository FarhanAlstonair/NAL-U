import React from "react";
import { useParams, useNavigate } from "react-router-dom";

const biddingProperties = [
  {
    id: 101,
    title: "Luxury Villa in Whitefield",
    location: "Whitefield, Bangalore",
    beds: 4,
    baths: 3,
    balcony: 2,
    furnished: "Furnished",
    rating: "RIBL A+",
    urgent: false,
    description:
      "A luxurious villa located in the heart of Whitefield with modern amenities, spacious rooms, and a beautiful garden.",
    carpetArea: "3,500 sq ft",
    superArea: "4,200 sq ft",
    floors: 2,
    facing: "East",
    amenities: ["Swimming Pool", "Gym", "Garden", "24/7 Security"],
    nearbyPlaces: ["Whitefield Mall", "Metro Station", "Schools", "Hospitals"],
    price: "Starting Bid: ₹3.5 Cr",
    biddingEndTime: new Date(new Date().getTime() + 3600 * 1000 * 5), // 5 hours from now
    images: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=500&fit=crop",
      "https://images.unsplash.com/photo-1600607681234-1a2b3c4d5e6f?w=800&h=500&fit=crop"
    ]
  },
  {
    id: 102,
    title: "Modern Apartment in Koramangala",
    location: "Koramangala, Bangalore",
    beds: 3,
    baths: 2,
    balcony: 1,
    furnished: "Semi-Furnished",
    rating: "RIBL A",
    urgent: true,
    description:
      "A modern apartment with sleek design, located in a prime area of Koramangala, close to all amenities.",
    carpetArea: "1,200 sq ft",
    superArea: "1,500 sq ft",
    floors: 1,
    facing: "North",
    amenities: ["Clubhouse", "Parking", "Power Backup", "Children's Play Area"],
    nearbyPlaces: ["Koramangala Market", "Bus Stop", "Parks", "Restaurants"],
    price: "Starting Bid: ₹1.8 Cr",
    biddingEndTime: new Date(new Date().getTime() + 3600 * 1000 * 1.5), // 1.5 hours from now
    images: [
      "https://images.unsplash.com/photo-1600607681234-1a2b3c4d5e6f?w=800&h=500&fit=crop",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=500&fit=crop"
    ]
  },
];

function formatTimeLeft(timeLeftMs: number) {
  if (timeLeftMs <= 0) return "Ended";
  const totalSeconds = Math.floor(timeLeftMs / 1000);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return `${hours}h ${minutes}m ${seconds}s`;
}

export default function BiddingPropertyDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const property = biddingProperties.find((p) => p.id === Number(id));

  const [timeLeft, setTimeLeft] = React.useState<string>("");
  const [mainImage, setMainImage] = React.useState<string>("");

  React.useEffect(() => {
    if (!property) return;
    setMainImage(property.images[0]);
    const interval = setInterval(() => {
      const diff = property.biddingEndTime.getTime() - new Date().getTime();
      setTimeLeft(formatTimeLeft(diff));
    }, 1000);
    return () => clearInterval(interval);
  }, [property]);

  if (!property) {
    return (
      <div className="max-w-4xl mx-auto p-6">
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
    <div className="max-w-7xl mx-auto p-6 bg-white rounded-lg shadow-lg mt-10">
      <button
        onClick={() => navigate(-1)}
        className="mb-4 text-gray-700 hover:text-gray-900 flex items-center space-x-2"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
        </svg>
        <span>Back to Auctions</span>
      </button>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <img src={mainImage} alt={property.title} className="w-full h-[400px] object-cover rounded-lg shadow" />
          <div className="mt-4 flex space-x-4">
            {property.images.map((img, idx) => (
              <img
                key={idx}
                src={img}
                alt={`${property.title} ${idx + 1}`}
                className={`w-20 h-20 object-cover rounded cursor-pointer border-2 ${mainImage === img ? "border-orange-600" : "border-transparent"}`}
                onClick={() => setMainImage(img)}
              />
            ))}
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
              <p className="text-3xl font-extrabold text-gray-900">{property.price}</p>
              <p className="text-gray-600">₹8,500 - ₹12,000/sq.ft</p>
              <p className="text-gray-700 font-semibold mt-2">EMI from ₹41.4K</p>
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
            </div>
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
              {property.amenities.map((amenity, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-gray-700">{amenity}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="bg-white p-6 rounded-lg shadow-lg mt-8">
            <h2 className="text-3xl font-bold mb-6 text-pink-700 border-b-4 border-pink-400 pb-2">Location & Connectivity</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-xl font-semibold mb-4">Nearby Places</h3>
                <ul className="list-disc list-inside text-gray-700 space-y-1">
                  {property.nearbyPlaces.map((place, index) => (
                    <li key={index}>{place}</li>
                  ))}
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
            <h2 className="text-3xl font-bold mb-6 text-pink-700 border-b-4 border-pink-400 pb-2">Contact Auction Team</h2>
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
          <div className="mt-8 flex space-x-6">
            <button className="bg-orange-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-orange-700 transition">
              Place Your Bid
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
