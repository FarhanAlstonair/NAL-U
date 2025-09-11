// src/utils/api.ts
import { Property, PropertyFormData } from '../types';
import { mockProperties } from "../lib/mock-data";

const API_BASE = ((import.meta as any).env?.VITE_API_BASE)
  || ((window as any).__API_BASE)
  || 'http://localhost/realical-php-api/api';

// 🧠 mapper: DB row -> frontend Property
function mapRowToProperty(row: any): Property {
  const amenities = row.amenities ? JSON.parse(row.amenities) : [];
  const customAmenities = row.custom_amenities ? JSON.parse(row.custom_amenities) : [];
  const lat = row.latitude != null ? parseFloat(row.latitude) : null;
  const lng = row.longitude != null ? parseFloat(row.longitude) : null;

  return {
    id: String(row.id),
    title: row.title,
    type: row.type,                                   // 'apartment' | 'house' | ...
    bhk: row.bhk,
    address: row.address,
    city: row.city,
    state: row.state,
    pincode: row.pincode,
    landmark: row.landmark ?? '',
    area: Number(row.area),
    price: Number(row.price),
    listingIntent: row.listing_intent,               // map snake_case -> camelCase
    status: row.status,                              // 'active' | 'sold' | ...
    amenities,                                       // parsed JSON array
    customAmenities,                                 // parsed JSON array
    virtualTour: row.virtual_tour ?? undefined,
    sellerType: row.seller_type ?? undefined,
    biddingEnabled: Boolean(row.bidding_enabled),
    coordinates: lat != null && lng != null ? { lat, lng } : undefined,
    views: Number(row.views ?? 0),
    inquiries: Number(row.inquiries ?? 0),
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    description: row.description ?? '',

    // Backend list doesn't return these; keep empty defaults so UI stays happy
    images: [],
    videos: [],
    imageCategories: {},
  };
}

export const api = {
  // already created earlier
  createProperty: async (data: PropertyFormData): Promise<{ id: number }> => {
    const fd = new FormData();
    fd.append('title', data.title);
    fd.append('type', data.type);
    if (data.sellerType) fd.append('sellerType', data.sellerType);
    if (data.bhk) fd.append('bhk', data.bhk);
    fd.append('area', String(data.area));
    fd.append('price', String(data.price));
    fd.append('listing_intent', data.listingIntent);
    fd.append('description', data.description);
    if (data.biddingEnabled !== undefined) fd.append('biddingEnabled', String(data.biddingEnabled));
    fd.append('address', data.address);
    fd.append('city', data.city);
    fd.append('state', data.state);
    fd.append('pincode', data.pincode);
    if (data.landmark) fd.append('landmark', data.landmark);
    if (data.virtualTour) fd.append('virtualTour', data.virtualTour);
    if (data.termsAccepted !== undefined) fd.append('termsAccepted', String(data.termsAccepted));

    if (data.amenities) fd.append('amenities', JSON.stringify(data.amenities));
    if (data.customAmenities) fd.append('customAmenities', JSON.stringify(data.customAmenities));
    if (data.coordinates) fd.append('coordinates', JSON.stringify(data.coordinates));

    (data.images || []).forEach(f => fd.append('images[]', f));
    (data.videos || []).forEach(f => fd.append('videos[]', f));
    Object.entries(data.imageCategories || {}).forEach(([cat, files]) => {
      (files || []).forEach(f => fd.append(`imageCategories[${cat}][]`, f));
    });
    (data.requiredDocuments || []).forEach(doc => {
      // @ts-ignore
      if (doc && doc.file && doc.type) {
        // @ts-ignore
        fd.append('doc_types[]', String(doc.type));
        // @ts-ignore
        fd.append('docs[]', doc.file as File);
      }
    });

    const res = await fetch(`${API_BASE}/properties/create.php`, { method: 'POST', body: fd });
    if (!res.ok) throw new Error((await res.json().catch(()=>({}))).error || 'Failed to create property');
    return res.json();
  },

  // 🔁 Update fetch list to support {"properties":[...]} or plain array
  fetchProperties: async (): Promise<Property[]> => {
    try {
      const res = await fetch(`${API_BASE}/properties/list.php`, { credentials: 'include' });
      if (!res.ok) throw new Error('Failed to load properties');
      const payload = await res.json();
      const rows = Array.isArray(payload) ? payload : (payload.properties ?? []);
      return rows.map(mapRowToProperty);
    } catch (error) {
      // Fallback to mock data when API is unreachable
      return mockProperties.map((p) => ({
        id: p.id,
        title: p.title,
        type: (p as any).type || (p as any).propertyType?.toString().toLowerCase() || 'apartment',
        bhk: (p as any).bhk ?? undefined,
        address: (p as any).address || (p as any).location || '',
        city: (p as any).city || '',
        state: (p as any).state || '',
        pincode: (p as any).pincode || '',
        landmark: (p as any).landmark || '',
        area: (p as any).area ?? (p as any).size ?? 0,
        price: Number((p as any).price ?? 0),
        listingIntent: (p as any).listingIntent || ((p as any).isUrgentSale ? 'urgent-sale' : 'sale'),
        status: (p as any).status || 'active',
        amenities: (p as any).features || [],
        customAmenities: [],
        virtualTour: undefined,
        sellerType: 'owner',
        biddingEnabled: Boolean((p as any).isBiddingEnabled),
        coordinates: undefined,
        views: Number((p as any).views || 0),
        inquiries: 0,
        createdAt: (p as any).createdAt instanceof Date ? (p as any).createdAt.toISOString() : String((p as any).createdAt || ''),
        updatedAt: (p as any).updatedAt instanceof Date ? (p as any).updatedAt.toISOString() : String((p as any).updatedAt || ''),
        description: (p as any).description || '',
        images: (p as any).images || [],
        videos: [],
        imageCategories: {},
      }));
    }
  },

  // 🔍 Normalizer for single property endpoint (supports both shapes)
  fetchPropertyById: async (id: string | number): Promise<Property | null> => {
    const res = await fetch(`${API_BASE}/properties/get.php?id=${id}`, { credentials: 'include' });
    if (res.status === 404) return null;
    if (!res.ok) throw new Error('Failed to load property');

    const payload = await res.json();
    const row = payload.property ?? payload; // support both {property:row,...} and raw row
    return mapRowToProperty(row);
  },
};