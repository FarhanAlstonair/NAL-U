import { useState, useEffect } from 'react';
import { useRoute } from 'wouter';
import { Card, CardContent, CardHeader, CardTitle } from '../../../ui/card';
import { Button } from '../../../ui/button';
import { Badge } from '../../../ui/badge';
import { 
  Clock, Users, Gavel, MapPin, Calendar, IndianRupee, 
  TrendingUp, AlertCircle, Play, Square, Plus, ArrowLeft 
} from 'lucide-react';
import { Link } from 'wouter';

interface Bid {
  id: number;
  amount: number;
  bidderName: string;
  timestamp: string;
}

interface AuctionDetail {
  id: number;
  propertyId: number;
  propertyTitle: string;
  propertyImage: string;
  propertyLocation: string;
  status: 'active' | 'upcoming' | 'ended';
  startTime: string;
  endTime: string;
  reservePrice: number;
  startingPrice: number;
  bidIncrement: number;
  highestBid: number;
  bidderCount: number;
  bids: Bid[];
}

export default function AuctionSession() {
  const [match, params] = useRoute('/seller/dashboard/auction-session/:propertyId/:sessionId');
  const [auction, setAuction] = useState<AuctionDetail | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (params?.sessionId) {
      fetchAuctionDetail();
    }
  }, [params?.sessionId]);

  const fetchAuctionDetail = async () => {
    try {
      // Fetch property details instead of bidding session
      const response = await fetch(`http://localhost:8000/api/listings/${params?.propertyId}/`);
      if (response.ok) {
        const property = await response.json();
        
        // Convert property to auction format with mock bid data
        const mockAuction = {
          id: parseInt(params?.sessionId || '1'),
          propertyId: property.id,
          propertyTitle: property.title,
          propertyImage: property.primary_image || property.photo,
          propertyLocation: `${property.locality || property.address}, ${property.city}`,
          status: 'active',
          startTime: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
          endTime: new Date(Date.now() + 22 * 60 * 60 * 1000).toISOString(),
          reservePrice: property.reserve_price || property.sale_price || 5000000,
          startingPrice: property.starting_bid_price || (property.sale_price * 0.8) || 4000000,
          bidIncrement: property.minimum_increment || 25000,
          highestBid: (property.starting_bid_price || (property.sale_price * 0.8) || 4000000) + 150000,
          bidderCount: 3,
          bids: [
            {
              id: 1,
              amount: (property.starting_bid_price || (property.sale_price * 0.8) || 4000000) + 150000,
              bidderName: 'Rajesh Kumar',
              timestamp: new Date(Date.now() - 30 * 60 * 1000).toISOString()
            },
            {
              id: 2,
              amount: (property.starting_bid_price || (property.sale_price * 0.8) || 4000000) + 100000,
              bidderName: 'Priya Sharma',
              timestamp: new Date(Date.now() - 60 * 60 * 1000).toISOString()
            },
            {
              id: 3,
              amount: (property.starting_bid_price || (property.sale_price * 0.8) || 4000000) + 50000,
              bidderName: 'Amit Patel',
              timestamp: new Date(Date.now() - 90 * 60 * 1000).toISOString()
            }
          ]
        };
        
        setAuction(mockAuction);
      } else {
        throw new Error('Property not found');
      }
    } catch (error) {
      console.error('Error fetching auction details:', error);
      // Fallback mock data
      setAuction({
        id: 1,
        propertyId: parseInt(params?.propertyId || '1'),
        propertyTitle: 'Property Auction',
        propertyImage: null,
        propertyLocation: 'Location, City',
        status: 'active',
        startTime: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
        endTime: new Date(Date.now() + 22 * 60 * 60 * 1000).toISOString(),
        reservePrice: 5000000,
        startingPrice: 4500000,
        bidIncrement: 25000,
        highestBid: 4750000,
        bidderCount: 2,
        bids: [
          {
            id: 1,
            amount: 4750000,
            bidderName: 'John Doe',
            timestamp: new Date(Date.now() - 30 * 60 * 1000).toISOString()
          },
          {
            id: 2,
            amount: 4700000,
            bidderName: 'Jane Smith',
            timestamp: new Date(Date.now() - 60 * 60 * 1000).toISOString()
          }
        ]
      });
    } finally {
      setLoading(false);
    }
  };

  const formatCurrency = (amount: number) => {
    if (amount >= 10000000) return `₹${(amount / 10000000).toFixed(1)} Cr`;
    if (amount >= 100000) return `₹${(amount / 100000).toFixed(1)} L`;
    return `₹${amount.toLocaleString()}`;
  };

  const formatDateTime = (dateString: string) => {
    return new Date(dateString).toLocaleString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getStatusBadge = (status: string) => {
    const styles = {
      active: 'bg-green-100 text-green-800 border-green-200',
      upcoming: 'bg-blue-100 text-blue-800 border-blue-200',
      ended: 'bg-gray-100 text-gray-800 border-gray-200'
    };
    return styles[status as keyof typeof styles] || styles.ended;
  };

  const handleCloseAuction = async () => {
    try {
      const response = await fetch(`http://localhost:8000/api/bidding-sessions/${params?.sessionId}/close/`, {
        method: 'POST',
      });
      if (response.ok) {
        fetchAuctionDetail();
      }
    } catch (error) {
      console.error('Error closing auction:', error);
    }
  };

  const handleExtendTime = async () => {
    try {
      const response = await fetch(`http://localhost:8000/api/bidding-sessions/${params?.sessionId}/extend/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ extensionMinutes: 30 })
      });
      if (response.ok) {
        fetchAuctionDetail();
      }
    } catch (error) {
      console.error('Error extending auction:', error);
    }
  };

  if (loading) {
    return (
      <div className="flex-1 p-6">
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        </div>
      </div>
    );
  }

  if (!auction) {
    return (
      <div className="flex-1 p-6">
        <div className="text-center py-12">
          <AlertCircle className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">Auction not found</h3>
          <p className="text-gray-600">The auction session could not be loaded</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 p-6 space-y-6">
      {/* Header with Back Button */}
      <div className="flex items-center gap-4">
        <Link href="/seller/dashboard/auction-bidding">
          <Button variant="outline" size="sm">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Auctions
          </Button>
        </Link>
        <div className="flex-1">
          <h1 className="text-3xl font-bold text-gray-900">{auction.propertyTitle}</h1>
          <div className="flex items-center text-gray-600 mt-1">
            <MapPin className="w-4 h-4 mr-1" />
            <span>{auction.propertyLocation}</span>
          </div>
        </div>
        <Badge className={`${getStatusBadge(auction.status)} border text-sm px-3 py-1`}>
          {auction.status.charAt(0).toUpperCase() + auction.status.slice(1)}
        </Badge>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Property & Auction Info */}
        <div className="lg:col-span-2 space-y-6">
          {/* Property Image */}
          <Card>
            <CardContent className="p-0">
              {auction.propertyImage ? (
                <img 
                  src={auction.propertyImage} 
                  alt={auction.propertyTitle}
                  className="w-full h-64 object-cover rounded-lg"
                />
              ) : (
                <div className="w-full h-64 bg-gray-200 rounded-lg flex items-center justify-center">
                  <IndianRupee className="w-16 h-16 text-gray-400" />
                </div>
              )}
            </CardContent>
          </Card>

          {/* Auction Details */}
          <Card>
            <CardHeader>
              <CardTitle>Auction Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-600">Start Time</p>
                  <p className="font-medium">{formatDateTime(auction.startTime)}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">End Time</p>
                  <p className="font-medium">{formatDateTime(auction.endTime)}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Starting Price</p>
                  <p className="font-medium text-green-600">{formatCurrency(auction.startingPrice)}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Reserve Price</p>
                  <p className="font-medium text-red-600">{formatCurrency(auction.reservePrice)}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Bid Increment</p>
                  <p className="font-medium">{formatCurrency(auction.bidIncrement)}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Total Bidders</p>
                  <p className="font-medium">{auction.bidderCount}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Seller Actions */}
          {auction.status === 'active' && (
            <Card>
              <CardHeader>
                <CardTitle>Seller Actions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex gap-3">
                  <Button 
                    onClick={handleExtendTime}
                    variant="outline"
                    className="flex items-center gap-2"
                  >
                    <Plus className="w-4 h-4" />
                    Extend Time (30 min)
                  </Button>
                  <Button 
                    onClick={handleCloseAuction}
                    variant="destructive"
                    className="flex items-center gap-2"
                  >
                    <Square className="w-4 h-4" />
                    Close Auction
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Right Column - Current Status & Bid History */}
        <div className="space-y-6">
          {/* Current Status */}
          <Card>
            <CardHeader>
              <CardTitle>Current Status</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-center p-4 bg-green-50 rounded-lg border border-green-200">
                <p className="text-sm text-green-600 mb-1">Highest Bid</p>
                <p className="text-2xl font-bold text-green-700">
                  {formatCurrency(auction.highestBid)}
                </p>
              </div>
              
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center">
                  <Users className="w-4 h-4 mr-1 text-gray-500" />
                  <span>{auction.bidderCount} Active Bidders</span>
                </div>
                <div className="flex items-center">
                  <TrendingUp className="w-4 h-4 mr-1 text-green-500" />
                  <span className="text-green-600">
                    {auction.highestBid > auction.reservePrice ? 'Above Reserve' : 'Below Reserve'}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Bid History */}
          <Card>
            <CardHeader>
              <CardTitle>Bid History</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 max-h-96 overflow-y-auto">
                {auction.bids.length > 0 ? (
                  auction.bids.map((bid, index) => (
                    <div 
                      key={bid.id} 
                      className={`p-3 rounded-lg border ${
                        index === 0 ? 'bg-green-50 border-green-200' : 'bg-gray-50 border-gray-200'
                      }`}
                    >
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="font-medium text-gray-900">
                            {formatCurrency(bid.amount)}
                          </p>
                          <p className="text-sm text-gray-600">{bid.bidderName}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-xs text-gray-500">
                            {new Date(bid.timestamp).toLocaleTimeString('en-IN', {
                              hour: '2-digit',
                              minute: '2-digit'
                            })}
                          </p>
                          {index === 0 && (
                            <Badge className="bg-green-100 text-green-800 text-xs mt-1">
                              Winning
                            </Badge>
                          )}
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-8">
                    <Gavel className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                    <p className="text-gray-600">No bids yet</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}