import { MarketInsights } from "./components/MarketInsights";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { Header } from "./components/Header";
import { HeroSection } from "./components/HeroSection";
import { FeaturedProperties } from "./components/FeaturedProperties";
import { BiddingProperties } from "./components/BiddingProperties";
import { FinancialTools } from "./components/FinancialTools";
import { ImmersiveExperience } from "./components/ImmersiveExperience";
import { SellersAgents } from "./components/SellersAgents";
import { NALServices } from "./components/NALServices";
import { KnowledgeHub } from "./components/KnowledgeHub";
import { SearchByCities } from "./components/SearchByCities";
import { Footer } from "./components/Footer";
import { PropertyDetail } from "./components/PropertyDetail";
import BiddingPropertyDetail from "./pages/BiddingPropertyDetail";
import { PropertyListing } from "./components/PropertyListing";
import { Properties } from "./components/Properties";
import { AgentLogin } from "./components/AgentLogin";
import AgentDashboard from "./components/AgentDashboard";
import { SellerLogin } from "./components/SellerLogin";
import SellerDashboard from "./components/seller-dashboard/src/App";
import { AdminLogin } from "./components/AdminLogin";
import { AdminDashboard } from "./pages/AdminDashboard";
import { AboutUs } from "./components/AboutUs";
import { ContactUs } from "./components/ContactUs";
import { ListingForm } from "./pages/ListingForm";
import { SinglePageListingForm } from "./pages/SinglePageListingForm";
import { EMICalculator } from "./pages/EMICalculator";
import BudgetCalculator from "./pages/BudgetCalculator";
import AreaConverter from "./pages/AreaConverter";
import LoginPage from "./pages/LoginPage";
import BlogDetail from "./pages/BlogDetail";
import { PremiumPackages } from "./pages/PremiumPackages";
import { BuyerDashboard } from "./pages/BuyerDashboard";
import { ListingProvider } from "./context/ListingContext";
import { ScrollToTop } from "./components/ScrollToTop";
import Chatbot from "./components/chatbot.jsx";
import { ToastProvider } from "./components/toast/ToastProvider";

function HomePage() {
  return (
    <>
      <HeroSection />
      <FeaturedProperties />
      <BiddingProperties />
      <SearchByCities />
      <MarketInsights />
      <FinancialTools />
      <ImmersiveExperience />
      <SellersAgents />
      <NALServices />
      <KnowledgeHub />
      
    </>
  );
}

function AppContent() {
  const location = useLocation();
  const isDashboardRoute = location.pathname.includes('/dashboard');
  const isLoginRoute = location.pathname === '/login';

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {!isDashboardRoute && !isLoginRoute && <Header />}
      <main className="flex-1">
        <Routes>
          <Route path="/agent" element={<AgentLogin />} />
          <Route path="/agent/dashboard/*" element={<AgentDashboard />} />
          <Route path="/seller" element={<SellerLogin />} />
          <Route path="/seller/dashboard/*" element={<SellerDashboard />} />
          <Route path="/admin" element={<AdminLogin />} />
          <Route path="/admin/dashboard/*" element={<AdminDashboard />} />
          <Route path="/buyer/dashboard" element={<BuyerDashboard />} />
          <Route path="/properties" element={<Properties />} />
          <Route path="/property/:id" element={<PropertyDetail />} />
          <Route path="/bidding-property/:id" element={<BiddingPropertyDetail />} />
          <Route path="/about" element={<AboutUs />} />
          <Route path="/contact" element={<ContactUs />} />
          <Route path="/list-property" element={<ListingProvider><ListingForm /></ListingProvider>} />
          <Route path="/single-page-listing" element={<SinglePageListingForm />} />
          <Route path="/emi-calculator" element={<EMICalculator />} />
          <Route path="/budget-calculator" element={<BudgetCalculator />} />
          <Route path="/area-converter" element={<AreaConverter />} />
          <Route path="/premium" element={<PremiumPackages />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/blog/:id" element={<BlogDetail />} />
          <Route path="/" element={<HomePage />} />
        </Routes>
      </main>
      {!isDashboardRoute && !isLoginRoute && <Footer />}
      <Chatbot />
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <ToastProvider>
        <ScrollToTop />
        <AppContent />
      </ToastProvider>
    </Router>
  );
}
