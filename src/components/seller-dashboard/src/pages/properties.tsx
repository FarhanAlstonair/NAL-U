
import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "../components/ui/dialog";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "../components/ui/alert-dialog";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";
import { Eye, Edit, Pause, Trash2, Plus, MapPin, Calendar, IndianRupee, Bed, Bath, Square, Play } from "lucide-react";
import { Link } from "wouter";
import { useState, useEffect, useMemo } from "react";
import { api } from "../utils/api";
import type { Property as PropertyRow } from "../types";
import { mockProperties } from "../lib/mock-data";
import { useToast } from "../../../../hooks/useToast";

export default function Properties() {
  const [filters, setFilters] = useState({
    status: 'all',
    listingIntent: 'all', 
    city: '',
    search: ''
  });
  const [selectedProperty, setSelectedProperty] = useState<any>(null);
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false);
  const [propertyVideos, setPropertyVideos] = useState([]);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [editForm, setEditForm] = useState({
    title: "",
    location: "",
    status: "",
    price: "",
    description: ""
  });
  const [properties, setProperties] = useState<PropertyRow[]>([]);
  const [loading, setLoading] = useState(true);
  const toast = useToast();

  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        const list = await api.fetchProperties();
        console.log('Loaded properties:', list);
        setProperties(list);
      } catch (error) {
        console.error('Failed to load properties:', error);
        // Fallback to mock data if API is unreachable
        const fallback: PropertyRow[] = mockProperties.map((p: any) => ({
          id: String(p.id),
          title: p.title,
          type: (p.type || p.propertyType || 'apartment').toString().toLowerCase(),
          bhk: p.bhk ?? undefined,
          address: p.address || p.location || '',
          city: p.city || '',
          state: p.state || '',
          pincode: p.pincode || '',
          landmark: p.landmark || '',
          area: Number(p.area ?? p.size ?? 0),
          price: Number(p.price ?? 0),
          listingIntent: p.listingIntent || (p.isUrgentSale ? 'urgent-sale' : 'sale'),
          status: p.status || 'active',
          amenities: p.features || [],
          customAmenities: [],
          virtualTour: undefined,
          sellerType: 'owner',
          biddingEnabled: Boolean(p.isBiddingEnabled),
          coordinates: undefined,
          views: Number(p.views || 0),
          inquiries: 0,
          createdAt: p.createdAt instanceof Date ? p.createdAt.toISOString() : String(p.createdAt || ''),
          updatedAt: p.updatedAt instanceof Date ? p.updatedAt.toISOString() : String(p.updatedAt || ''),
        }));
        setProperties(fallback);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-100 text-green-800";
      case "inactive":
        return "bg-orange-100 text-orange-800";
      case "under_review":
        return "bg-blue-100 text-blue-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case "active":
        return "Active";
      case "inactive":
        return "Inactive";
      case "under_review":
        return "Under Review";
      default:
        return status;
    }
  };

  // Filter properties based on current filters
  const filteredProperties = useMemo(() => {
    return properties.filter((property: PropertyRow) => {
      const matchesStatus = filters.status === 'all' || property.status === filters.status;
      const matchesIntent = filters.listingIntent === 'all' || property.listingIntent === filters.listingIntent;
      const matchesCity = !filters.city || property.city === filters.city;
      const matchesSearch = !filters.search || 
        property.title.toLowerCase().includes(filters.search.toLowerCase()) ||
        property.address.toLowerCase().includes(filters.search.toLowerCase()) ||
        property.city.toLowerCase().includes(filters.search.toLowerCase());

      return matchesStatus && matchesIntent && matchesCity && matchesSearch;
    });
  }, [properties, filters]);

  if (loading) return <div className="p-4">Loading properties…</div>;

  const handleView = async (property: any) => {
    setSelectedProperty(property);
    setIsViewDialogOpen(true);
    
    // Fetch videos for this property
    try {
      console.log('Fetching media for property ID:', property.id);
      const response = await fetch(`http://localhost:8000/api/listings/${property.id}/media/`);
      console.log('Response status:', response.status);
      
      if (response.ok) {
        const media = await response.json();
        console.log('Media response:', media);
        setPropertyVideos(media.videos || []);
      } else {
        const errorText = await response.text();
        console.error('API Error:', errorText);
      }
    } catch (error) {
      console.error('Error fetching videos:', error);
    }
  };

  const handleEdit = (property: any) => {
    setSelectedProperty(property);
    setEditForm({
      title: property.title,
      location: property.location,
      status: property.status,
      price: property.price,
      description: property.description || ""
    });
    setIsEditDialogOpen(true);
  };

  const handlePause = (property: any) => {
    // Toggle between active and inactive for demo purposes
    const newStatus = property.status === "active" ? "inactive" : "active";

    // Update the properties state to trigger re-render
    setProperties(prevProperties =>
      prevProperties.map(p =>
        p.id === property.id ? { ...p, status: newStatus } : p
      )
    );

    // In real app, update backend here
    // No alert needed - state change is immediate and visible
  };

  const handleDelete = (property: any) => {
    setSelectedProperty(property);
    setIsDeleteDialogOpen(true);
  };

  const confirmDelete = async () => {
    if (selectedProperty) {
      try {
        console.log('Deleting property with ID:', selectedProperty.id);
        await api.deleteProperty(selectedProperty.id);
        
        // Update the properties state to remove the property
        setProperties(prevProperties =>
          prevProperties.filter(p => p.id !== selectedProperty.id)
        );
        
        console.log('Property and all related media deleted successfully');
        toast.success('Property deleted successfully');
      } catch (error) {
        console.error('Failed to delete property:', error);
        toast.error('Failed to delete property: ' + (error as Error).message);
      } finally {
        setIsDeleteDialogOpen(false);
        setSelectedProperty(null);
      }
    }
  };

  return (
    <div className="flex-1 overflow-y-auto">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-4 py-3">
        <h1 className="text-2xl font-semibold text-gray-900">My Properties</h1>
        <p className="text-sm text-gray-600">Manage and track your property listings</p>
      </div>
      <div className="p-0">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">
              Properties ({filteredProperties.length})
            </h2>
            <p className="text-gray-600 mt-1">
              Manage your property listings
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
            <div className="flex gap-2">
              <Input
                placeholder="Search properties..."
                value={filters.search}
                onChange={(e) => setFilters({...filters, search: e.target.value})}
                className="w-48"
              />
              <Select value={filters.status} onValueChange={(value) => setFilters({...filters, status: value})}>
                <SelectTrigger className="w-32">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="inactive">Inactive</SelectItem>
                  <SelectItem value="under_review">Under Review</SelectItem>
                </SelectContent>
              </Select>
              <Select value={filters.listingIntent} onValueChange={(value) => setFilters({...filters, listingIntent: value})}>
                <SelectTrigger className="w-32">
                  <SelectValue placeholder="Intent" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Intent</SelectItem>
                  <SelectItem value="sale">Sale</SelectItem>
                  <SelectItem value="rent">Rent</SelectItem>
                  <SelectItem value="urgent-sale">Urgent Sale</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <Link href="/seller/dashboard/add-property">
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                Add Property
              </Button>
            </Link>
          </div>
        </div>

        {/* Properties Grid */}
        {filteredProperties.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {filteredProperties.map((property) => (
              <Card key={property.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="relative">
                  <img 
                    src={"https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250"}
                    alt={property.title}
                    className="w-full h-48 object-cover"
                  />
                  <Badge className={`absolute top-3 right-3 ${getStatusColor(property.status)}`}>
                    {getStatusLabel(property.status)}
                  </Badge>
                </div>
                <CardContent className="p-4">
                  <h3 className="font-semibold text-lg mb-2">{property.title}</h3>
                  <p className="text-gray-600 text-sm mb-2">{property.city}, {property.state}</p>
                  <p className="text-xs text-gray-500 mb-3">{property.bhk || property.type} • {property.area} sq ft</p>
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-xl font-bold text-green-600">
                      {property.price >= 10000000 
                        ? `₹${(property.price / 10000000).toFixed(1)} Cr`
                        : property.price >= 100000
                        ? `₹${Math.round(property.price / 100000)} L`
                        : property.price >= 1000
                        ? `₹${Math.round(property.price / 1000)}K`
                        : `₹${property.price.toLocaleString()}`
                      }
                    </span>
                    <span className="text-sm text-gray-500">{property.views} views</span>
                  </div>
                  <div className="space-y-2">
                    {/* Primary Action Row */}
                    <div className="flex gap-2">
                      {property.biddingEnabled ? (
                        <Link href={`/seller/dashboard/auction-session/${property.id}/1`} className="flex-1">
                          <Button size="sm" className="w-full bg-green-600 hover:bg-green-700">
                            <Calendar className="h-4 w-4 mr-1" />
                            View Bids
                          </Button>
                        </Link>
                      ) : (
                        <Link href={`/seller/dashboard/enable-bidding/${property.id}`} className="flex-1">
                          <Button variant="outline" size="sm" className="w-full border-blue-600 text-blue-600 hover:bg-blue-50">
                            <Calendar className="h-4 w-4 mr-1" />
                            Enable Bidding
                          </Button>
                        </Link>
                      )}
                      <Button variant="outline" size="sm" onClick={() => handleView(property)}>
                        <Eye className="h-4 w-4" />
                      </Button>
                    </div>
                    
                    {/* Secondary Action Row */}
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" onClick={() => handleEdit(property)} className="flex-1">
                        <Edit className="h-4 w-4 mr-1" />
                        Edit
                      </Button>
                      <Button variant="outline" size="sm" onClick={() => handlePause(property)}>
                        {property.status === "inactive" ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
                      </Button>
                      <Button variant="outline" size="sm" onClick={() => handleDelete(property)}>
                        <Trash2 className="h-4 w-4 text-red-500" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <svg
              className="mx-auto w-16 h-16 text-gray-400 mb-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              No properties found
            </h3>
            <p className="text-gray-600 mb-4">
              Try adjusting your filters or search terms
            </p>
            <button
              onClick={() => setFilters({
                status: 'all',
                listingIntent: 'all',
                city: '',
                search: ''
              })}
              className="text-blue-600 hover:underline"
            >
              Clear all filters
            </button>
          </div>
        )}

        {/* View Property Dialog */}
        <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
          <DialogContent className="max-w-3xl">
            <DialogHeader>
              <DialogTitle>Property Details</DialogTitle>
            </DialogHeader>
            {selectedProperty && (
              <div className="space-y-4">
                <div className="flex gap-4">
                  <img 
                    src={selectedProperty.images?.[0]} 
                    alt={selectedProperty.title} 
                    className="w-48 h-32 rounded-lg object-cover"
                  />
                  <div>
                    <h3 className="text-xl font-semibold">{selectedProperty.title}</h3>
                    <p className="text-muted-foreground">{selectedProperty.description}</p>
                    <div className="flex gap-4 mt-2">
                      <div className="flex items-center gap-1 text-sm">
                        <Bed className="w-4 h-4" />
                        <span>{selectedProperty.bedrooms} Bedrooms</span>
                      </div>
                      <div className="flex items-center gap-1 text-sm">
                        <Bath className="w-4 h-4" />
                        <span>{selectedProperty.bathrooms} Bathrooms</span>
                      </div>
                      <div className="flex items-center gap-1 text-sm">
                        <Square className="w-4 h-4" />
                        <span>{selectedProperty.size} sqft</span>
                      </div>
                    </div>
                    <p className="mt-2 text-sm text-muted-foreground">
                      <MapPin className="inline w-4 h-4 mr-1" />
                      {selectedProperty.location}
                    </p>
                    <p className="mt-2 font-semibold text-lg">
                      ₹{parseFloat(selectedProperty.price).toLocaleString()}
                    </p>
                  </div>
                </div>
                
                {/* Property Video */}
                <div className="mt-4">
                  <h4 className="text-lg font-semibold mb-2">Property Video ({propertyVideos.length} found)</h4>
                  {propertyVideos.length > 0 ? (
                    <div className="aspect-video bg-gray-900 rounded-lg overflow-hidden">
                      <video
                        controls
                        className="w-full h-full object-cover"
                        src={`http://localhost:8000${propertyVideos[0].url}`}
                      >
                        Your browser does not support the video tag.
                      </video>
                    </div>
                  ) : (
                    <div className="aspect-video bg-gray-100 rounded-lg flex items-center justify-center">
                      <p className="text-gray-500">No video available</p>
                    </div>
                  )}
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>

        {/* Edit Property Dialog */}
        <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
          <DialogContent className="max-w-3xl">
            <DialogHeader>
              <DialogTitle>Edit Property</DialogTitle>
            </DialogHeader>
            {selectedProperty && (
              <form className="space-y-4" onSubmit={(e) => {
                e.preventDefault();

                // Update the properties state with new data
                setProperties(prevProperties =>
                  prevProperties.map(p =>
                    p.id === selectedProperty.id ? {
                      ...p,
                      title: editForm.title,
                      location: editForm.location,
                      status: editForm.status,
                      price: Number(editForm.price),
                      description: editForm.description
                    } : p
                  )
                );

                // In real app, submit updated data to backend here
                setIsEditDialogOpen(false);
              }}>
                <div>
                  <Label htmlFor="title">Property Title</Label>
                  <Input 
                    id="title" 
                    value={editForm.title} 
                    onChange={(e) => setEditForm({...editForm, title: e.target.value})} 
                    required 
                  />
                </div>
                <div>
                  <Label htmlFor="location">Location</Label>
                  <Input 
                    id="location" 
                    value={editForm.location} 
                    onChange={(e) => setEditForm({...editForm, location: e.target.value})} 
                    required 
                  />
                </div>
                <div>
                  <Label htmlFor="status">Status</Label>
                  <Select
                    value={editForm.status}
                    onValueChange={(value) => setEditForm({...editForm, status: value})}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="active">Active</SelectItem>
                      <SelectItem value="inactive">Inactive</SelectItem>
                      <SelectItem value="under_review">Under Review</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="price">Price</Label>
                  <Input 
                    id="price" 
                    type="number" 
                    value={editForm.price} 
                    onChange={(e) => setEditForm({...editForm, price: e.target.value})} 
                    required 
                  />
                </div>
                <div>
                  <Label htmlFor="description">Description</Label>
                  <Textarea 
                    id="description" 
                    value={editForm.description} 
                    onChange={(e) => setEditForm({...editForm, description: e.target.value})} 
                    rows={3}
                  />
                </div>
                <div className="flex justify-end gap-2">
                  <Button type="button" variant="outline" onClick={() => setIsEditDialogOpen(false)}>Cancel</Button>
                  <Button type="submit">Save</Button>
                </div>
              </form>
            )}
          </DialogContent>
        </Dialog>

        {/* Delete Confirmation Dialog */}
        <AlertDialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
          <AlertDialogTrigger />
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Confirm Delete</AlertDialogTitle>
              <AlertDialogDescription>
                Are you sure you want to delete the property "{selectedProperty?.title}"? This action cannot be undone.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction onClick={confirmDelete}>Delete</AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </div>
  );
}
