
import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { Plus, Megaphone, MousePointer, TrendingUp, BarChart3, Pause, Edit } from "lucide-react";
import { mockCampaigns, mockProperties, getPropertyById } from "../lib/mock-data";
import { useState } from "react";

export default function Campaigns() {
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-100 text-green-800";
      case "paused":
        return "bg-yellow-100 text-yellow-800";
      case "completed":
        return "bg-blue-100 text-blue-800";
      case "draft":
        return "bg-gray-100 text-gray-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const formatCurrency = (amount: string | number) => {
    return `$${parseFloat(amount.toString()).toLocaleString()}`;
  };

  const toDate = (value: any): Date => {
    return value instanceof Date ? value : new Date(value);
  };

  const formatDateRange = (startDate: any, endDate: any) => {
    const s = toDate(startDate);
    const e = toDate(endDate);
    const formatOptions: Intl.DateTimeFormatOptions = { month: 'short', day: 'numeric' };
    return `${s.toLocaleDateString('en-US', formatOptions)} - ${e.toLocaleDateString('en-US', formatOptions)}`;
  };

  // Calculate overview stats
  const activeCampaigns = mockCampaigns.filter(c => c.status === "active").length;
  const totalClicks = mockCampaigns.reduce((sum, c) => sum + (c.clicks || 0), 0);
  const totalSpent = mockCampaigns.reduce((sum, c) => sum + parseFloat(c.spent || "0"), 0);
  const avgROI = totalSpent > 0 ? (totalClicks / totalSpent * 100).toFixed(1) : "0";

  // Filter campaigns based on selected filters
  const filteredCampaigns = mockCampaigns.filter(campaign => {
    return statusFilter === "all" || campaign.status === statusFilter;
  });

  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">Ad Campaigns</h2>
      </div>
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <Button data-testid="create-campaign-button">
              <Plus className="mr-2 h-4 w-4" />
              Create Campaign
            </Button>
            
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-48" data-testid="filter-campaigns">
                <SelectValue placeholder="All Campaigns" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Campaigns</SelectItem>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="paused">Paused</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <div className="text-sm text-muted-foreground">
            Total spend: <span className="font-medium text-foreground">{formatCurrency(totalSpent)}</span> this month
          </div>
        </div>

        {/* Campaign Performance Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card data-testid="stat-active-campaigns">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Active Campaigns</p>
                  <p className="text-3xl font-bold text-foreground">{activeCampaigns}</p>
                </div>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Megaphone className="text-primary text-xl" />
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card data-testid="stat-total-clicks">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Clicks</p>
                  <p className="text-3xl font-bold text-foreground">{totalClicks.toLocaleString()}</p>
                </div>
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <MousePointer className="text-blue-600 text-xl" />
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card data-testid="stat-avg-roi">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Avg. ROI</p>
                  <p className="text-3xl font-bold text-green-600">{avgROI}x</p>
                </div>
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <TrendingUp className="text-green-600 text-xl" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Campaigns Table */}
        <Card>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-muted/50 border-b border-border">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                      Campaign
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                      Property
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                      Budget
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                      Duration
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                      Performance
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {filteredCampaigns.map((campaign) => {
                    const property = getPropertyById(campaign.propertyId);
                    
                    if (!property) return null;
                    
                    return (
                      <tr key={campaign.id} className="hover:bg-muted/50" data-testid={`campaign-row-${campaign.id}`}>
                        <td className="px-6 py-4">
                          <div>
                            <p className="text-sm font-medium text-foreground">{campaign.name}</p>
                            <p className="text-xs text-muted-foreground">{campaign.type} campaign</p>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <img 
                              src={property.images?.[0] || "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=40&h=40"}
                              alt={property.title}
                              className="w-8 h-8 rounded object-cover"
                            />
                            <span className="text-sm text-foreground">{property.title}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div>
                            <p className="text-sm font-medium text-foreground">{formatCurrency(campaign.budget)}</p>
                            <p className="text-xs text-muted-foreground">{formatCurrency(campaign.spent || "0")} spent</p>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-sm text-foreground">
                          {formatDateRange(campaign.startDate, campaign.endDate)}
                        </td>
                        <td className="px-6 py-4">
                          <div>
                            <p className="text-sm font-medium text-foreground">{campaign.views} views</p>
                            <p className="text-xs text-muted-foreground">{campaign.leads} inquiries</p>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <Badge className={getStatusColor(campaign.status)}>
                            {campaign.status.charAt(0).toUpperCase() + campaign.status.slice(1)}
                          </Badge>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2">
                            <Button variant="ghost" size="sm" data-testid={`view-campaign-${campaign.id}`}>
                              <BarChart3 className="h-4 w-4" />
                            </Button>
                            {campaign.status === "active" && (
                              <Button variant="ghost" size="sm" data-testid={`pause-campaign-${campaign.id}`}>
                                <Pause className="h-4 w-4" />
                              </Button>
                            )}
                            <Button variant="ghost" size="sm" data-testid={`edit-campaign-${campaign.id}`}>
                              <Edit className="h-4 w-4" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
    </div>
  );
}
