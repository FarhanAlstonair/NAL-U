import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { Upload, Eye, Link, Trash2, FileText, File } from "lucide-react";
import { mockDocuments } from "../lib/mock-data";
import { useState } from "react";

export default function Documents() {
  const [typeFilter, setTypeFilter] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const getStatusColor = (status: string) => {
    switch (status) {
      case "verified":
        return "bg-green-100 text-green-800";
      case "pending":
        return "bg-orange-100 text-orange-800";
      case "rejected":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getFileTypeIcon = (fileType: string) => {
    switch (fileType.toLowerCase()) {
      case "pdf":
        return <FileText className="w-4 h-4 text-red-600" />;
      default:
        return <File className="w-4 h-4 text-blue-600" />;
    }
  };

  const getFileTypeColor = (fileType: string) => {
    switch (fileType.toLowerCase()) {
      case "pdf":
        return "bg-red-100";
      default:
        return "bg-blue-100";
    }
  };

  const mockDocumentRequests = [
    {
      id: "req-1",
      documentType: "Legal Documents",
      propertyTitle: "Downtown Apartment",
      requesterName: "Sarah Johnson",
      status: "pending",
      requestDate: new Date("2024-12-15T10:30:00"),
    },
    {
      id: "req-2",
      documentType: "Property Deed",
      propertyTitle: "Suburban Villa",
      requesterName: "Mike Brown",
      status: "approved",
      requestDate: new Date("2024-12-14T14:00:00"),
      expiryDate: new Date("2024-12-20"),
    },
  ];

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    }).format(date);
  };

  // Filter documents based on selected filters
  const filteredDocuments = mockDocuments.filter(document => {
    const typeMatch = typeFilter === "all" || 
      (typeFilter === "legal" && document.documentType === "Legal Documents") ||
      (typeFilter === "ownership" && document.documentType === "Ownership Proof") ||
      (typeFilter === "tax" && document.documentType === "Tax Records");
    const statusMatch = statusFilter === "all" || document.status === statusFilter;
    return typeMatch && statusMatch;
  });

  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">Document Repository</h2>
      </div>
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <Button data-testid="upload-documents-button">
              <Upload className="mr-2 h-4 w-4" />
              Upload Documents
            </Button>
            
            <Select value={typeFilter} onValueChange={setTypeFilter}>
              <SelectTrigger className="w-48" data-testid="filter-document-types">
                <SelectValue placeholder="All Types" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="legal">Legal Documents</SelectItem>
                <SelectItem value="ownership">Ownership Proof</SelectItem>
                <SelectItem value="tax">Tax Records</SelectItem>
                <SelectItem value="certificate">Certificates</SelectItem>
              </SelectContent>
            </Select>
            
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-32" data-testid="filter-document-status">
                <SelectValue placeholder="All Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="verified">Verified</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="rejected">Rejected</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Document Repository */}
          <div className="lg:col-span-2">
            <Card data-testid="document-repository">
              <CardHeader>
                <CardTitle>Document Repository</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-muted/50 border-b border-border">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                          Document
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                          Type
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                          Status
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                          Linked Properties
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                      {filteredDocuments.map((document) => (
                        <tr key={document.id} className="hover:bg-muted/50" data-testid={`document-row-${document.id}`}>
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-3">
                              <div className={`w-8 h-8 ${getFileTypeColor(document.fileType)} rounded-lg flex items-center justify-center`}>
                                {getFileTypeIcon(document.fileType)}
                              </div>
                              <div>
                                <p className="text-sm font-medium text-foreground">{document.fileName}</p>
                                <p className="text-xs text-muted-foreground">
                                  Uploaded {formatDate(document.createdAt || new Date())}
                                </p>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4 text-sm text-foreground">{document.documentType}</td>
                          <td className="px-6 py-4">
                            <Badge className={getStatusColor(document.status)}>
                              {document.status.charAt(0).toUpperCase() + document.status.slice(1)}
                            </Badge>
                          </td>
                          <td className="px-6 py-4 text-sm text-foreground">
                            {document.linkedProperties} properties
                          </td>
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-2">
                              <Button variant="ghost" size="sm" data-testid={`view-document-${document.id}`}>
                                <Eye className="h-4 w-4" />
                              </Button>
                              <Button variant="ghost" size="sm" data-testid={`link-document-${document.id}`}>
                                <Link className="h-4 w-4" />
                              </Button>
                              <Button variant="ghost" size="sm" data-testid={`delete-document-${document.id}`}>
                                <Trash2 className="h-4 w-4 text-destructive" />
                              </Button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Document Requests */}
          <div>
            <Card data-testid="document-requests">
              <CardHeader>
                <CardTitle>Document Requests</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockDocumentRequests.map((request) => (
                    <div key={request.id} className="p-4 border border-border rounded-lg" data-testid={`document-request-${request.id}`}>
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <p className="text-sm font-medium text-foreground">{request.documentType}</p>
                          <p className="text-xs text-muted-foreground">{request.propertyTitle}</p>
                        </div>
                        <Badge className={getStatusColor(request.status)}>
                          {request.status.charAt(0).toUpperCase() + request.status.slice(1)}
                        </Badge>
                      </div>
                      <p className="text-xs text-muted-foreground mb-3">
                        Requested by: {request.requesterName}
                      </p>
                      
                      {request.status === "pending" && (
                        <div className="flex gap-2">
                          <Button size="sm" className="bg-green-100 text-green-800 hover:bg-green-200" data-testid={`approve-request-${request.id}`}>
                            Approve
                          </Button>
                          <Button size="sm" variant="destructive" data-testid={`reject-request-${request.id}`}>
                            Reject
                          </Button>
                        </div>
                      )}
                      
                      {request.status === "approved" && request.expiryDate && (
                        <div className="text-xs text-muted-foreground">
                          Expires: {formatDate(request.expiryDate)}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
    </div>
  );
}
