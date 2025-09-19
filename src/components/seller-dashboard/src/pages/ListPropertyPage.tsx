import { ListingForm } from "@/pages/ListingForm";

export default function ListPropertyPage() {
  return (
    <div className="flex-1 overflow-y-auto p-6 space-y-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground">Add New Property</h1>
        <p className="text-muted-foreground mt-1">Fill in the details to list your property</p>
      </div>
      {/* Listing Form */}
      <ListingForm />
    </div>
  );
}