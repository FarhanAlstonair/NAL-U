import Dashboard from "./pages/dashboard";
import PremiumPropertyDashboard from "./pages/PremiumPropertyDashboard";
import ListPropertyPage from "./pages/ListPropertyPage";
import { ListingForm } from "@/pages/ListingForm";
import leads from "./pages/leads";
import bookings from "./pages/bookings";
import BookingScheduling from "./pages/BookingScheduling";
import MarketingTools from "./pages/MarketingTools";
import documents from "./pages/documents";
import campaigns from "./pages/campaigns";
import analytics from "./pages/analytics";
import valuation from "./pages/valuation";
import AuctionHold from "./pages/auction-hold";
import UrgentVisits from "./pages/urgent-visits";
import AuctionBidding from "./pages/auction-bidding";
import BiddingManagement from "./pages/BiddingManagement";
import promote from "./pages/promote";
import Financials from "./pages/financials";
import Settings from "./pages/settings";
import Hosting from "./pages/hosting";
import EditProperty from "./pages/EditProperty";
import PropertyDetails from "./pages/PropertyDetails";
import NotFound from "./pages/not-found";

export const routes = [
  { path: "/", component: PremiumPropertyDashboard },
  { path: "/properties", component: PremiumPropertyDashboard },
  { path: "/add-property", component: ListPropertyPage },
  { path: "/list-property", component: ListPropertyPage },
  { path: "/leads", component: leads },
  { path: "/bookings", component: bookings },
  { path: "/booking-scheduling", component: BookingScheduling },
  { path: "/marketing-tools", component: MarketingTools },
  { path: "/documents", component: documents },
  { path: "/campaigns", component: campaigns },
  { path: "/analytics", component: analytics },
  { path: "/valuation", component: valuation },
  { path: "/auction-hold", component: AuctionHold },
  { path: "/urgent-visits", component: UrgentVisits },
  { path: "/auction-bidding", component: AuctionBidding },
  { path: "/bidding-management", component: BiddingManagement },
  { path: "/promote", component: promote },
  { path: "/financials", component: Financials },
  { path: "/settings", component: Settings },
  { path: "/hosting", component: Hosting },
  { path: "/edit-property", component: EditProperty },
  { path: "/property-details", component: PropertyDetails },
  { path: "*", component: NotFound },
];
