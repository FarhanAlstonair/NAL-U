
import { Card, CardContent, CardHeader } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { Input } from "../components/ui/input";
import { Avatar, AvatarFallback } from "../components/ui/avatar";
import { ScrollArea } from "../components/ui/scroll-area";
import { Phone, MessageCircle, Calendar, Search, Filter, MapPin, MoreVertical, Send, Paperclip, Zap, FileText } from "lucide-react";
import { mockLeads, getPropertyById, getBuyerById } from "../lib/mock-data";
import { useState } from "react";

export default function Leads() {
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [selectedLeadId, setSelectedLeadId] = useState<string | null>(null);
  const [messageInput, setMessageInput] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  const getInterestLevelColor = (level: string) => {
    switch (level) {
      case "high":
        return "bg-red-100 text-red-800"; // HOT badge color
      case "medium":
        return "bg-yellow-100 text-yellow-800"; // WARM badge color
      case "low":
        return "bg-blue-100 text-blue-800"; // CONTACTED badge color
      case "new":
        return "bg-green-100 text-green-800"; // NEW badge color
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getInterestLabel = (level: string) => {
    switch (level) {
      case "high":
        return "HOT";
      case "medium":
        return "WARM";
      case "low":
        return "CONTACTED";
      case "new":
        return "NEW";
      default:
        return "";
    }
  };

  const filteredLeads = mockLeads.filter(lead => {
    const statusMatch = statusFilter === "all" || lead.status === statusFilter;
    const property = getPropertyById(lead.propertyId);
    const searchMatch = !searchQuery ||
      (property && property.title?.toLowerCase().includes(searchQuery.toLowerCase())) ||
      lead.message?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lead.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lead.email?.toLowerCase().includes(searchQuery.toLowerCase());
    return statusMatch && searchMatch;
  });

  const selectedLead = filteredLeads.find(lead => lead.id === selectedLeadId);
  const selectedBuyer = selectedLead ? getBuyerById(selectedLead.buyerId) : null;
  const selectedProperty = selectedLead ? getPropertyById(selectedLead.propertyId) : null;

  const handleSendMessage = () => {
    if (!messageInput.trim()) return;
    // For demo, just clear input. In real app, would send message to backend.
    setMessageInput("");
  };

  return (
    <div className="flex-1 overflow-hidden">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-4 py-3">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">Leads & Inquiries</h1>
            <p className="text-sm text-gray-600">Manage your property inquiries and conversations</p>
          </div>
          <div className="flex items-center gap-3">
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="All Leads" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Leads</SelectItem>
                <SelectItem value="new">New</SelectItem>
                <SelectItem value="contacted">Contacted</SelectItem>
                <SelectItem value="follow-up">Follow-up</SelectItem>
                <SelectItem value="closed">Closed</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline" size="sm">
              <Filter className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
      <div className="flex gap-4 h-[calc(100vh-130px)] p-0">
        {/* Left panel: Leads list */}
        <Card className="w-2/5 shadow-lg flex flex-col border border-gray-200 bg-white rounded-lg">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2 mb-4">
                <h2 className="text-xl font-bold text-gray-900">Lead Management CRM</h2>
                <Badge className="bg-green-100 text-green-800 text-xs">AI Insights</Badge>
              </div>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input
                  type="text"
                  placeholder="Search leads..."
                  className="pl-10 h-9"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </CardHeader>
            <CardContent className="p-4 flex-1 overflow-hidden">
              <ScrollArea className="h-full">
                <div className="space-y-2 pr-2">
                  {filteredLeads.slice(0, 3).map((lead) => {
                    const buyer = getBuyerById(lead.buyerId);
                    const property = getPropertyById(lead.propertyId);
                    if (!buyer || !property) return null;
                    const isSelected = lead.id === selectedLeadId;

                    // Calculate unread count for demo (random or static)
                    const unreadCount = Math.floor(Math.random() * 3); // Replace with real unread count logic


                    const priceRange: Record<string, string> = {
                      "prop-1": "₹2.5-3.0 Cr",
                      "prop-2": "₹3.8-4.5 Cr",
                      "prop-3": "₹1.4-1.8 Cr",
                    };
                    const priceRangeValue = priceRange[property.id] || "";
                    return (
                      <div
                        key={lead.id}
                        className={`p-3 rounded-lg cursor-pointer border ${isSelected ? "border-blue-600 bg-blue-100" : "border-transparent hover:bg-gray-100"}`}
                        onClick={() => setSelectedLeadId(lead.id)}
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className="relative">
                              <Avatar className="w-10 h-10">
                                <AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-600 text-white">
                                  {buyer.firstName?.[0]}{buyer.lastName?.[0]}
                                </AvatarFallback>
                              </Avatar>
                              {unreadCount > 0 && (
                                <div className="absolute -top-1 -right-1 bg-blue-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs font-semibold">
                                  {unreadCount}
                                </div>
                              )}
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2 mb-1">
                                <span className="font-semibold text-gray-900 text-sm">{buyer.firstName} {buyer.lastName}</span>
                                <Badge className={`${getInterestLevelColor(lead.interestLevel)} text-xs px-2 py-1 flex items-center gap-1 rounded-md`}>
                                  {lead.interestLevel === "high" && <span>🔥</span>}
                                  {lead.interestLevel === "medium" && <span>⚡</span>}
                                  {lead.interestLevel === "low" && <span>💬</span>}
                                  {lead.interestLevel === "new" && <span>🌟</span>}
                                  {getInterestLabel(lead.interestLevel)}
                                </Badge>
                              </div>
                              <div className="text-xs text-gray-500 mb-1">
                                <span>{property.bedrooms}BHK {property.propertyType} • {property.location}</span>
                              </div>
                              <div className="text-xs text-gray-600 mb-1 line-clamp-2">{lead.message}</div>
                              <div className="text-xs text-blue-600 font-semibold">{priceRangeValue}</div>
                            </div>
                          </div>
                          <div className="text-xs text-gray-500">2 min ago</div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </ScrollArea>
            </CardContent>
        </Card>

        {/* Right panel: Conversation */}
        <Card className="flex-1 shadow-lg flex flex-col h-full border border-gray-200 bg-white rounded-lg">
          {selectedLead ? (
            <>
              <CardHeader className="pb-3 bg-white border-b flex-shrink-0">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Avatar className="w-12 h-12 ring-2 ring-blue-100">
                      <AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-600 text-white">
                        {(selectedBuyer?.firstName?.[0] || '')}{(selectedBuyer?.lastName?.[0] || '')}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="font-semibold text-gray-900">{selectedBuyer?.firstName} {selectedBuyer?.lastName}</div>
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <MapPin className="w-4 h-4" />
                        <span className="truncate max-w-[200px]">{selectedProperty?.title}</span>
                        <Badge className={`${getInterestLevelColor(selectedLead?.interestLevel)} text-xs`}>
                          {getInterestLabel(selectedLead?.interestLevel)}
                        </Badge>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm" className="flex items-center gap-2 hover:bg-blue-50 transition-colors">
                      <Phone className="w-4 h-4" />
                      Call
                    </Button>
                    <Button variant="outline" size="sm" className="flex items-center gap-2 hover:bg-green-50 transition-colors">
                      <Calendar className="w-4 h-4" />
                      Schedule Tour
                    </Button>
                    <Button variant="ghost" size="sm" className="hover:bg-gray-100">
                      <MoreVertical className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              
              {/* Messages Area */}
              <div className="flex-1 overflow-hidden">
                <ScrollArea className="h-full p-3">
                  <div className="space-y-4">
                    {/* For demo, static messages */}
                    <div className="flex justify-start">
                      <div className="max-w-xs p-3 bg-gray-100 rounded-2xl rounded-tl-md shadow-sm border border-gray-200">
                        <div className="text-gray-800">Hi, I am interested in your {selectedProperty?.title} in {selectedProperty?.location}.</div>
                        <div className="text-xs text-gray-500 mt-2">
                          10:30 AM
                        </div>
                      </div>
                    </div>
                    <div className="flex justify-end">
                      <div className="max-w-xs p-3 bg-blue-600 text-white rounded-2xl rounded-tr-md shadow-sm">
                        <div>Hello! Thank you for your interest. The property is available and ready for immediate possession.</div>
                        <div className="text-xs text-blue-100 mt-2">
                          10:32 AM
                        </div>
                      </div>
                    </div>
                    <div className="flex justify-start">
                      <div className="max-w-xs p-3 bg-white rounded-2xl rounded-tl-md shadow-sm border">
                        <div className="text-gray-800">Great! What is the exact location and can I get the floor plan?</div>
                        <div className="text-xs text-gray-500 mt-2">
                          10:35 AM
                        </div>
                      </div>
                    </div>
                    <div className="flex justify-end">
                      <div className="max-w-xs p-3 bg-blue-600 text-white rounded-2xl rounded-tr-md shadow-sm">
                        <div>Sure! It is located on 100 Feet Road, Koramangala 5th Block. Let me share the floor plan.</div>
                        <div className="text-xs text-blue-100 mt-2">
                          10:37 AM
                        </div>
                      </div>
                    </div>
                    <div className="flex justify-start">
                      <div className="max-w-xs p-3 bg-white rounded-2xl rounded-tl-md shadow-sm border">
                        <div className="text-gray-800">Is the property available for site visit this weekend?</div>
                        <div className="text-xs text-gray-500 mt-2">
                          11:45 AM
                        </div>
                      </div>
                    </div>
                  </div>
                </ScrollArea>
              </div>
              
              {/* Input Area - Fixed at bottom */}
              <div className="border-t bg-white flex-shrink-0">
                {/* Message Input */}
                <div className="p-2 flex items-center gap-2">
                  <div className="flex-1 relative">
                    <Input
                      type="text"
                      placeholder="Type your message..."
                      className="pr-12 h-10"
                      value={messageInput}
                      onChange={(e) => setMessageInput(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" && !e.shiftKey) {
                          e.preventDefault();
                          handleSendMessage();
                        }
                      }}
                    />
                    <Button
                      variant="ghost"
                      size="sm"
                      className="absolute right-2 top-1/2 transform -translate-y-1/2 h-6 w-6 p-0 hover:bg-gray-100"
                    >
                      <Paperclip className="w-3 h-3 text-gray-400" />
                    </Button>
                  </div>
                  <Button
                    onClick={handleSendMessage}
                    size="sm"
                    className="h-10 px-4 bg-blue-600 hover:bg-blue-700 transition-colors"
                    disabled={!messageInput.trim()}
                  >
                    <Send className="w-3 h-3" />
                  </Button>
                </div>
                {/* Quick Actions */}
                <div className="px-2 pb-2 flex items-center gap-2">
                  <Button variant="outline" size="sm" className="flex items-center gap-1 h-8 text-xs">
                    <Zap className="w-3 h-3" />
                    Quick Reply
                  </Button>
                  <Button variant="outline" size="sm" className="flex items-center gap-1 h-8 text-xs">
                    <FileText className="w-3 h-3" />
                    AI Template
                  </Button>
                </div>
              </div>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center">
              <div className="text-center text-gray-500">
                <MessageCircle className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                <p className="text-lg font-medium">Select a lead to start conversation</p>
                <p className="text-sm">Choose a lead from the list to view and continue the conversation</p>
              </div>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
