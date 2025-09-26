import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../../ui/card';
import { Button } from '../../../ui/button';
import { Badge } from '../../../ui/badge';
import { Calendar, Clock, Users, Gavel, IndianRupee, TrendingUp } from 'lucide-react';
import { Link } from 'wouter';

interface AuctionSession {
  id: number;
  propertyId: number;
  propertyTitle: string;
  propertyImage?: string;
  propertyLocation: string;
  status: 'active' | 'upcoming' | 'ended';
  startTime: string;
  endTime: string;
  reservePrice: number;
  startingPrice: number;
  bidIncrement: number;
  highestBid: number;
  bidderCount: number;
}

const AuctionBidding: React.FC = () => {
  const [sessions, setSessions] = useState<AuctionSession[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAuctionSessions();
  }, []);

  const fetchAuctionSessions = async () => {
    try {
      // Fetch only properties with listing_type = 'bidding'
      const response = await fetch('http://localhost:8000/api/listings/');
      if (response.ok) {
        const data = await response.json();
        const allProperties = Array.isArray(data) ? data : (data.results || []);
        
        console.log('All properties:', allProperties);
        
        // Filter only bidding properties
        const biddingProperties = allProperties.filter((property: any) => 
          property.listing_type === 'bidding' || property.bidding_enabled
        );
        
        console.log('Bidding properties:', biddingProperties);
        
        // Convert properties to auction sessions format
        const mockSessions = biddingProperties.map((property: any, index: number) => ({
          id: property.id,
          propertyId: property.id,
          propertyTitle: property.title,
          propertyLocation: `${property.locality || property.address}, ${property.city}`,
          status: 'active',
          startTime: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
          endTime: new Date(Date.now() + 22 * 60 * 60 * 1000).toISOString(),
          reservePrice: Number(property.reserve_price || property.sale_price || 5000000),
          startingPrice: Number(property.starting_bid_price || (property.sale_price && property.sale_price * 0.8) || 4000000),
          bidIncrement: Number(property.minimum_increment || 25000),
          highestBid: Number(property.starting_bid_price || (property.sale_price && property.sale_price * 0.8) || 4000000) + (index * 50000),
          bidderCount: Math.floor(Math.random() * 5) + 1
        }));
        
        console.log('Mock sessions:', mockSessions);
        setSessions(mockSessions);
      } else {
        throw new Error('API failed');
      }
    } catch (error) {
      console.error('Error fetching auction sessions:', error);
      setSessions([]);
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

  if (loading) {
    return (
      <div className="flex-1 p-6">
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto p-6">
      <div className="bg-white border-b border-gray-200 px-6 py-4 mb-6">
        <h1 className="text-2xl font-semibold text-gray-900">Auction & Bidding</h1>
        <p className="text-sm text-gray-600">Manage your property auctions and monitor bidding activity</p>
      </div>
      
      {sessions.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {sessions.map((session) => (
            <Card key={session.id} className="overflow-hidden hover:shadow-lg transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-lg">{session.propertyTitle}</CardTitle>
                    <p className="text-sm text-gray-600 mt-1">{session.propertyLocation}</p>
                  </div>
                  <Badge className={`${getStatusBadge(session.status)} border text-xs`}>
                    {session.status.charAt(0).toUpperCase() + session.status.slice(1)}
                  </Badge>
                </div>
              </CardHeader>
              
              <CardContent className="space-y-4">
                {/* Auction Stats */}
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-gray-600">Current Bid</p>
                    <p className="font-semibold text-green-600">{formatCurrency(session.highestBid)}</p>
                  </div>
                  <div>
                    <p className="text-gray-600">Reserve Price</p>
                    <p className="font-semibold text-red-600">{formatCurrency(session.reservePrice)}</p>
                  </div>
                  <div className="flex items-center">
                    <Users className="w-4 h-4 mr-1 text-gray-500" />
                    <span>{session.bidderCount} Bidders</span>
                  </div>
                  <div className="flex items-center">
                    <TrendingUp className="w-4 h-4 mr-1 text-green-500" />
                    <span className={session.highestBid >= session.reservePrice ? 'text-green-600' : 'text-red-600'}>
                      {session.highestBid >= session.reservePrice ? 'Above Reserve' : 'Below Reserve'}
                    </span>
                  </div>
                </div>
                
                {/* Timing */}
                <div className="bg-gray-50 p-3 rounded-lg">
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center">
                      <Calendar className="w-4 h-4 mr-1 text-gray-500" />
                      <span>Start: {formatDateTime(session.startTime)}</span>
                    </div>
                    <div className="flex items-center">
                      <Clock className="w-4 h-4 mr-1 text-gray-500" />
                      <span>End: {formatDateTime(session.endTime)}</span>
                    </div>
                  </div>
                </div>
                
                {/* Actions */}
                <div className="flex gap-2">
                  <Link href={`/seller/dashboard/auction-session/${session.propertyId}/${session.id}`} className="flex-1">
                    <Button className="w-full" size="sm">
                      <Gavel className="w-4 h-4 mr-1" />
                      View Bids
                    </Button>
                  </Link>
                  {session.status === 'upcoming' && (
                    <Button variant="outline" size="sm">
                      Edit
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <Gavel className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            No Active Auctions
          </h3>
          <p className="text-gray-600 mb-4">
            You don't have any auction sessions yet. Enable bidding on your properties to start.
          </p>
          <Link href="/seller/dashboard/properties">
            <Button>
              <IndianRupee className="w-4 h-4 mr-2" />
              View Properties
            </Button>
          </Link>
        </div>
      )}
    </div>
  );
};

export default AuctionBidding;