import { useState, useEffect } from 'react';
import { Link } from 'wouter';
import { useToast } from '../../../../hooks/useToast';
import { ConfirmModal } from '../../../ConfirmModal';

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
  const [showConfirm, setShowConfirm] = useState(false);
  const [deletePropertyId, setDeletePropertyId] = useState<number | null>(null);
  const toast = useToast();

  useEffect(() => {
    fetchAuctionSessions();
  }, []);

  const fetchAuctionSessions = async () => {
    try {
      const response = await fetch('http://localhost:8000/api/listings/');
      if (response.ok) {
        const data = await response.json();
        const allProperties = Array.isArray(data) ? data : (data.results || []);
        
        // Filter bidding and urgent sale properties
        const biddingProperties = allProperties.filter((property: any) => 
          property.listing_type?.toLowerCase() === 'bidding' || 
          property.listing_type?.toLowerCase() === 'urgent sale' ||
          property.bidding_enabled
        );
        
        // Convert to auction sessions with real data
        const auctionSessions = biddingProperties.map((property: any, index: number) => {
          const now = new Date();
          const startDate = property.auction_start_date ? new Date(property.auction_start_date) : new Date(now.getTime() - 2 * 60 * 60 * 1000);
          const endDate = property.auction_end_date ? new Date(property.auction_end_date) : new Date(now.getTime() + 22 * 60 * 60 * 1000);
          
          let status: 'active' | 'upcoming' | 'ended' = 'active';
          if (now < startDate) status = 'upcoming';
          else if (now > endDate) status = 'ended';
          
          const reservePrice = Number(property.reserve_price || property.sale_price || 5000000);
          const startingBid = Number(property.starting_bid_amount || property.starting_bid_price || reservePrice * 0.8);
          
          return {
            id: property.id,
            propertyId: property.id,
            propertyTitle: property.title,
            propertyImage: property.primary_image?.url ? (property.primary_image.url.startsWith('http') ? property.primary_image.url : `http://localhost:8000${property.primary_image.url}`) : 
                         property.images?.[0]?.image || 
                         (property.images?.[0]?.url ? (property.images[0].url.startsWith('http') ? property.images[0].url : `http://localhost:8000${property.images[0].url}`) : null),
            propertyLocation: `${property.locality || property.address || ''}${(property.locality || property.address) && property.city ? ', ' : ''}${property.city || ''}`,
            status,
            startTime: startDate.toISOString(),
            endTime: endDate.toISOString(),
            reservePrice,
            startingPrice: startingBid,
            bidIncrement: Number(property.bid_increment_amount || property.minimum_increment || 25000),
            highestBid: startingBid + (index * 100000), // Mock current bid
            bidderCount: Math.floor(Math.random() * 8) + 1
          };
        });
        
        setSessions(auctionSessions);
      } else {
        setSessions([]);
      }
    } catch (error) {
      console.error('Error fetching auction sessions:', error);
      setSessions([]);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteClick = (propertyId: number) => {
    setDeletePropertyId(propertyId);
    setShowConfirm(true);
  };

  const deleteSession = async () => {
    if (!deletePropertyId) return;

    try {
      const resp = await fetch(`http://localhost:8000/api/listings/${deletePropertyId}/`, {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
      });

      if (resp.ok || resp.status === 204) {
        setSessions(prev => prev.filter(s => s.propertyId !== deletePropertyId));
        toast.success('Auction deleted successfully');
      } else {
        console.error('Failed to delete on server, status:', resp.status);
        toast.error('Failed to delete auction. Please try again.');
      }
    } catch (err) {
      console.error('Delete error:', err);
      toast.error('Delete request failed. Please check your connection.');
    } finally {
      setShowConfirm(false);
      setDeletePropertyId(null);
    }
  };

  const formatCurrency = (amount: number) => {
    if (amount >= 10000000) return `₹${(amount / 10000000).toFixed(1)} Cr`;
    if (amount >= 100000) return `₹${(amount / 100000).toFixed(1)} L`;
    return `₹${amount.toLocaleString('en-IN')}`;
  };

  const formatDateTime = (dateString: string) => {
    return new Date(dateString).toLocaleString('en-IN', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (loading) {
    return (
      <div className="flex-1 p-6 lg:p-10">
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#1366ec]"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto p-6 lg:p-10 bg-[#f6f7f8]">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-neutral-900">Auction Bidding Dashboard</h2>
          <p className="text-neutral-500 mt-1">Manage and monitor your property auction sessions effectively.</p>
        </div>
        
        {sessions.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {sessions.map((session) => {
              const statusConfig = {
                active: {
                  badge: 'bg-green-100 text-green-800',
                  dot: 'bg-green-500'
                },
                upcoming: {
                  badge: 'bg-blue-100 text-blue-800', 
                  dot: 'bg-blue-500'
                },
                ended: {
                  badge: 'bg-red-100 text-red-800',
                  dot: 'bg-red-500'
                }
              }[session.status];
              
              return (
                <div key={session.id} className="bg-white rounded-lg shadow-sm border border-neutral-200 overflow-hidden group">
                  {/* Property Image */}
                  <div className="relative">
                    <img 
                      src={session.propertyImage || 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=400&h=300&fit=crop'}
                      alt={session.propertyTitle}
                      className="w-full h-48 object-cover"
                      onError={(e) => {
                        e.currentTarget.src = 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=400&h=300&fit=crop';
                      }}
                    />
                    <div className="absolute top-2 right-2">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${statusConfig.badge}`}>
                        <span className={`w-2 h-2 mr-1.5 ${statusConfig.dot} rounded-full`} />
                        {session.status.charAt(0).toUpperCase() + session.status.slice(1)}
                      </span>
                    </div>
                  </div>
                  
                  {/* Property Details */}
                  <div className="p-4">
                    <h3 className="text-lg font-bold text-neutral-900">{session.propertyTitle}</h3>
                    <p className="text-sm text-neutral-500">{session.propertyLocation}</p>
                    
                    <div className="mt-4 space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-neutral-600">Current Bid:</span>
                        <span className="font-semibold text-neutral-800">{formatCurrency(session.highestBid)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-neutral-600">Reserve Price:</span>
                        <span className="font-semibold text-neutral-800">{formatCurrency(session.reservePrice)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-neutral-600">Bidders:</span>
                        <span className="font-semibold text-neutral-800">{session.bidderCount}</span>
                      </div>
                    </div>
                    
                    <div className="mt-4 pt-4 border-t border-neutral-200 text-xs text-neutral-500">
                      <p>Starts: {formatDateTime(session.startTime)}</p>
                      <p>Ends: {formatDateTime(session.endTime)}</p>
                    </div>
                  </div>
                  
                  {/* Action Buttons */}
                  <div className="p-4 flex gap-2">
                    <Link href={`/seller/dashboard/auction-session/${session.propertyId}/${session.id}`} className="flex-1">
                      <button className="w-full px-4 py-3 text-sm font-semibold bg-white text-blue-600 border border-blue-600 hover:bg-blue-50 transition-colors rounded-md">
                        View Bids
                      </button>
                    </Link>
                    <button
                      onClick={() => handleDeleteClick(session.propertyId)}
                      className="flex-1 px-4 py-3 text-sm font-semibold bg-red-600 text-white hover:bg-red-700 transition-colors rounded-md"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="w-16 h-16 mx-auto mb-4 text-neutral-400">
              <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" />
              </svg>
            </div>
            <h3 className="text-lg font-medium text-neutral-900 mb-2">
              No Active Auctions
            </h3>
            <p className="text-neutral-600 mb-4">
              You don't have any auction sessions yet. Enable bidding on your properties to start.
            </p>
            <Link href="/seller/dashboard/properties">
              <button className="px-6 py-2 bg-[#1366ec] text-white rounded-lg hover:bg-[#1366ec]/90 font-medium">
                View Properties
              </button>
            </Link>
          </div>
        )}
        
        <ConfirmModal
          isOpen={showConfirm}
          title="Delete Auction"
          message="Are you sure you want to delete this auction? This action cannot be undone and will remove all associated bids."
          confirmText="Delete"
          cancelText="Cancel"
          onConfirm={deleteSession}
          onCancel={() => {
            setShowConfirm(false);
            setDeletePropertyId(null);
          }}
          variant="danger"
        />
      </div>
    </div>
  );
};

export default AuctionBidding;
