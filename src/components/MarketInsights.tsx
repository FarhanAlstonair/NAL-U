import { useState } from "react";
import { MapContainer, TileLayer, CircleMarker, Tooltip } from 'react-leaflet';

type HeatmapType = "demand" | "price" | "rentalYield" | "urgentSale";
type Level = "high" | "medium" | "low";

const cityLatLng = [
  { name: "Mumbai", lat: 19.0760, lng: 72.8777, demand: "high", price: "high", rentalYield: "low", urgentSale: "high" },
  { name: "Delhi", lat: 28.6139, lng: 77.2090, demand: "high", price: "high", rentalYield: "medium", urgentSale: "low" },
  { name: "Bangalore", lat: 12.9716, lng: 77.5946, demand: "medium", price: "low", rentalYield: "high", urgentSale: "medium" },
  { name: "Chennai", lat: 13.0827, lng: 80.2707, demand: "low", price: "medium", rentalYield: "medium", urgentSale: "low" },
  { name: "Pune", lat: 18.5204, lng: 73.8567, demand: "medium", price: "medium", rentalYield: "high", urgentSale: "medium" },
  { name: "Kolkata", lat: 22.5726, lng: 88.3639, demand: "low", price: "low", rentalYield: "medium", urgentSale: "high" },
] as const;

const color = (lvl: Level) =>
  lvl === "high" ? "#ef4444" : lvl === "medium" ? "#f97316" : "#22c55e";
const radius = (lvl: Level) => (lvl === "high" ? 14 : lvl === "medium" ? 9 : 6);

export function MarketInsights() {
  const [selectedHeatmap, setSelectedHeatmap] = useState<HeatmapType>("demand");

  return (
    <section className="py-16 bg-white">
      <div className="w-full px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">Heatmap</h2>
          <p className="text-gray-600 max-w-3xl mx-auto">
            Heatmap Integration — a colored overlay on the map that shows intensity of activity.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          <div className="w-full rounded-xl overflow-hidden border border-gray-300">
            <MapContainer
              center={[21.0, 78.0]}
              zoom={5}
              style={{ height: 500, width: "100%" }}
            >
              <TileLayer
                attribution='&copy; OpenStreetMap contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
              {cityLatLng.map((c) => {
                const lvl = c[selectedHeatmap] as Level;
                return (
                  <CircleMarker
                    key={c.name}
                    center={[c.lat, c.lng]}
                    radius={radius(lvl)}
                    pathOptions={{ color: color(lvl), fillColor: color(lvl), fillOpacity: 0.8 }}
                  >
                    <Tooltip>
                      <div style={{ fontWeight: 600 }}>{c.name}</div>
                      <div style={{ textTransform: "capitalize" }}>
                        {lvl} {selectedHeatmap}
                      </div>
                    </Tooltip>
                  </CircleMarker>
                );
              })}
            </MapContainer>
          </div>

          <div className="p-6 bg-white rounded-xl border border-gray-200 shadow-sm">
            <h3 className="text-2xl font-semibold mb-1">Heatmap Integration</h3>
            <p className="text-gray-700 mb-6">Heatmap = a colored overlay on the map that shows intensity of activity.</p>

            <div className="mb-6 grid grid-cols-1 gap-3">
              <label className="block text-sm font-medium text-gray-700 mb-2">Type</label>
              <select
                value={selectedHeatmap}
                onChange={(e) => setSelectedHeatmap(e.target.value as HeatmapType)}
                className="w-full p-2 border rounded"
              >
                <option value="demand">Demand Heatmap</option>
                <option value="price">Price Heatmap</option>
                <option value="rentalYield">Rental Yield Heatmap</option>
                <option value="urgentSale">Urgent Sale / Distress Heatmap</option>
              </select>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-3">Types of Heatmaps in NAL</h4>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <span className="inline-block h-3 w-3 rounded-full bg-red-500 mt-2" />
                  <p className="text-gray-700"><span className="font-semibold">Demand Heatmap →</span> Areas with highest buyer interest (searches, inquiries, shortlists).</p>
                </div>
                <div className="flex items-start gap-3">
                  <span className="inline-block h-3 w-3 rounded-full bg-rose-700 mt-2" />
                  <p className="text-gray-700"><span className="font-semibold">Price Heatmap →</span> Average price per sq.ft color-coded (green = affordable, red = expensive).</p>
                </div>
                <div className="flex items-start gap-3">
                  <span className="inline-block h-3 w-3 rounded-full bg-orange-500 mt-2" />
                  <p className="text-gray-700"><span className="font-semibold">Rental Yield Heatmap →</span> Investment hotspots with strong ROI.</p>
                </div>
                <div className="flex items-start gap-3">
                  <span className="inline-block h-3 w-3 rounded-full bg-yellow-600 mt-2" />
                  <p className="text-gray-700"><span className="font-semibold">Urgent Sale / Distress Heatmap →</span> Locations with many urgent sales.</p>
                </div>
              </div>

              <h4 className="text-lg font-semibold mt-6 mb-3">Intensity Legend</h4>
              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <div className="w-4 h-4 rounded-full bg-red-500"></div>
                  <span className="text-sm font-medium">High Intensity</span>
                  <span className="text-xs text-gray-500">- Large circles, red color</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-orange-500"></div>
                  <span className="text-sm font-medium">Medium Intensity</span>
                  <span className="text-xs text-gray-500">- Medium circles, orange color</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-green-500"></div>
                  <span className="text-sm font-medium">Low Intensity</span>
                  <span className="text-xs text-gray-500">- Small circles, green color</span>
                </div>
              </div>
              
              <div className="mt-4 p-3 bg-blue-50 rounded-lg">
                <p className="text-xs text-blue-700">
                  💡 <strong>Tip:</strong> Click on any circle to see detailed information about that location's {selectedHeatmap.replace(/([A-Z])/g, ' $1').toLowerCase()} data.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}