import { useEffect, useRef, useState } from "react";
import { MapContainer, TileLayer, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import 'leaflet.heat';

type HeatmapType = "demand" | "price" | "rentalYield" | "urgentSale";
type IntensityType = "low" | "medium" | "high";

const intensityWeight: Record<IntensityType, number> = {
  low: 0.3,
  medium: 0.6,
  high: 1.0
};

interface HeatmapPoint {
  lat: number;
  lng: number;
  intensity: IntensityType;
}

const heatmapData: Record<HeatmapType, HeatmapPoint[]> = {
  demand: [
    { lat: 19.076, lng: 72.8777, intensity: "high" },
    { lat: 28.7041, lng: 77.1025, intensity: "medium" },
    { lat: 12.9716, lng: 77.5946, intensity: "low" }
  ],
  price: [
    { lat: 19.076, lng: 72.8777, intensity: "medium" },
    { lat: 28.7041, lng: 77.1025, intensity: "high" },
    { lat: 12.9716, lng: 77.5946, intensity: "low" }
  ],
  rentalYield: [
    { lat: 19.076, lng: 72.8777, intensity: "low" },
    { lat: 28.7041, lng: 77.1025, intensity: "medium" },
    { lat: 12.9716, lng: 77.5946, intensity: "high" }
  ],
  urgentSale: [
    { lat: 19.076, lng: 72.8777, intensity: "high" },
    { lat: 28.7041, lng: 77.1025, intensity: "low" },
    { lat: 12.9716, lng: 77.5946, intensity: "medium" }
  ]
};

const HeatmapLayer = ({ points }: { points: HeatmapPoint[] }) => {
  const map = useMap();
  const layerRef = useRef<any>(null);

  useEffect(() => {
    if (!map) return;

    const addLayerSafely = () => {
      // Ensure the map has a valid size; otherwise leaflet.heat can crash
      const size = map.getSize();
      if (!size || size.y === 0 || size.x === 0) {
        return false;
      }

      // Ensure heatLayer plugin is available
      if (!(L as any).heatLayer) {
        console.warn("leaflet.heat plugin not available yet");
        return false;
      }

      const heatPoints = points.map(p => [p.lat, p.lng, intensityWeight[p.intensity]]);
      if (layerRef.current) {
        map.removeLayer(layerRef.current);
        layerRef.current = null;
      }
      try {
        layerRef.current = (L as any).heatLayer(heatPoints, { radius: 28, blur: 18, maxZoom: 17 });
        layerRef.current.addTo(map);
      } catch (e) {
        console.error("Failed to create heat layer", e);
        return false;
      }
      return true;
    };

    // Try immediately, otherwise wait for map to be ready and sized
    if (!addLayerSafely()) {
      // Invalidate size on next frame to ensure container dimensions are applied
      requestAnimationFrame(() => {
        map.invalidateSize(false);
        // Try again after resize/ready
        const tryAgain = () => addLayerSafely();
        map.once('resize', tryAgain);
        map.whenReady(tryAgain);
        // Also schedule a delayed retry as a fallback
        setTimeout(() => {
          map.invalidateSize(false);
          tryAgain();
        }, 150);
      });
    }

    return () => {
      if (layerRef.current) {
        map.removeLayer(layerRef.current);
        layerRef.current = null;
      }
    };
  }, [map, points]);

  return null;
};

export function MarketInsights() {
  const [selectedHeatmap, setSelectedHeatmap] = useState<HeatmapType>("demand");
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [containerReady, setContainerReady] = useState(false);
  const [mapReady, setMapReady] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const check = () => {
      const { clientWidth, clientHeight } = el;
      if (clientWidth > 0 && clientHeight > 0) {
        setContainerReady(true);
      }
    };
    check();
    const ro = new ResizeObserver(() => check());
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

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
          <div ref={containerRef} className="relative min-h-[500px] h-[500px] w-full rounded-xl overflow-hidden border border-gray-200 bg-gray-100 shadow-sm">
            {containerReady && (
            <MapContainer
              center={[20.5937, 78.9629]}
              zoom={5}
              scrollWheelZoom={false}
              style={{ height: "100%", width: "100%" }}
              className="!h-full !w-full"
              whenReady={() => {
                const mapInstance = (document.querySelector('.leaflet-container') as any)?._leaflet_map as L.Map | undefined;
                if (!mapInstance) return;
                mapInstance.invalidateSize(false);
                setTimeout(() => mapInstance.invalidateSize(false), 50);
                window.requestAnimationFrame(() => mapInstance.invalidateSize(false));
                setTimeout(() => setMapReady(true), 120);
              }}
            >
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
              {mapReady && <HeatmapLayer points={heatmapData[selectedHeatmap]} />}
            </MapContainer>
            )}
            {!containerReady && (
              <div className="absolute inset-0 flex items-center justify-center text-gray-500">Loading map…</div>
            )}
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

              <h4 className="text-lg font-semibold mt-6 mb-3">Color Logic</h4>
              <div className="flex flex-wrap gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-sm"><span className="h-2.5 w-2.5 rounded-full bg-green-500" /> Low → Green/Yellow</span>
                <span className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-sm"><span className="h-2.5 w-2.5 rounded-full bg-orange-500" /> Medium → Orange</span>
                <span className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-sm"><span className="h-2.5 w-2.5 rounded-full bg-red-500" /> High → Red</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
