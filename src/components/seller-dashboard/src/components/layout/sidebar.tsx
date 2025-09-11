import { Building, Users, BarChart3, ChevronDown, ChevronRight } from "lucide-react";
import { Link, useLocation } from "wouter";
import { cn } from "../../lib/utils";
import { useState } from "react";
const nalLogo = "/src/assets/logo.jpg";

type NavigationItem = {
  name: string;
  href?: string;
  icon: any;
  children?: NavigationItem[];
};

  const navigation: NavigationItem[] = [
    { name: "Dashboard", href: "/", icon: BarChart3 },
    {
      name: "My Properties",
      icon: Building,
      children: [
        { name: "Add Property", href: "/add-property", icon: Building },
        { name: "Manage Properties", href: "/properties", icon: Building },
      ],
    },
  {
    name: "Booking & Scheduling",
    icon: Users,
    children: [
      { name: "Property Visit Requests", href: "/bookings", icon: Users },
      { name: "Auction Hold & Confirmation", href: "/auction-hold", icon: Users },
      { name: "Urgent / Flash Sale Visits", href: "/urgent-visits", icon: Users },
    ],
  },
  { name: "Leads & Inquiries", href: "/leads", icon: Users },
  { name: "Auction / Bidding", href: "/auction-bidding", icon: BarChart3 },
  {
    name: "Marketing Tools",
    icon: BarChart3,
    children: [
      { name: "Ad Campaigns", href: "/campaigns", icon: BarChart3 },
      { name: "Promote Properties", href: "/promote", icon: BarChart3 },
    ],
  },
  { name: "Analytics & Market Insights", href: "/analytics", icon: BarChart3 },
  { name: "Valuation Tools", href: "/valuation", icon: Building },
  { name: "Financials & Transactions", href: "/financials", icon: BarChart3 },
  { name: "documents", href: "/documents", icon: BarChart3 },
  { name: "settings", href: "/settings", icon: BarChart3 },
];

export function Sidebar() {
  const [location] = useLocation();
  const [expandedSections, setExpandedSections] = useState<Set<string>>(new Set(["My Properties", "Booking & Scheduling", "Marketing Tools"]));
  const [isCollapsed, setIsCollapsed] = useState(false);

  const toggleSection = (sectionName: string) => {
    const newExpanded = new Set(expandedSections);
    if (newExpanded.has(sectionName)) {
      newExpanded.delete(sectionName);
    } else {
      newExpanded.add(sectionName);
    }
    setExpandedSections(newExpanded);
  };

  const renderNavigationItem = (item: NavigationItem) => {
    const isExpanded = expandedSections.has(item.name);
    const Icon = item.icon;

    if (item.children) {
      return (
        <li key={item.name}>
          <button
            onClick={() => toggleSection(item.name)}
            data-testid={`nav-section-${item.name.toLowerCase().replace(/\s+/g, '-')}`}
            className={cn(
              "w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors text-left",
              "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
            )}
          >
            <Icon className="w-4 h-4" />
            {!isCollapsed && item.name}
            {!isCollapsed && (isExpanded ? (
              <ChevronDown className="w-4 h-4 ml-auto" />
            ) : (
              <ChevronRight className="w-4 h-4 ml-auto" />
            ))}
          </button>
          {!isCollapsed && isExpanded && (
            <ul className="mt-2 space-y-1 ml-4">
              {item.children.map((child) => {
                const isActive = location === child.href;
                const ChildIcon = child.icon;
                
                return (
                  <li key={child.name}>
                    <Link
                      href={child.href!}
                      data-testid={`nav-link-${child.name.toLowerCase().replace(/\s+/g, '-')}`}
                      className={cn(
                        "flex items-center gap-2 px-3 py-2 rounded-md text-sm transition-colors",
                        isActive
                          ? "bg-primary text-primary-foreground"
                          : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                      )}
                    >
                      <ChildIcon className="w-3.5 h-3.5" />
                      {!isCollapsed && child.name}
                    </Link>
                  </li>
                );
              })}
            </ul>
          )}
        </li>
      );
    }

    // Single item without children
    const isActive = location === item.href;
    return (
      <li key={item.name}>
        <Link
          href={item.href!}
          data-testid={`nav-link-${item.name.toLowerCase().replace(/\s+/g, '-')}`}
          className={cn(
            "flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors",
            isActive
              ? "bg-primary text-primary-foreground"
              : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
          )}
        >
          <Icon className="w-4 h-4" />
          {!isCollapsed && item.name}
        </Link>
      </li>
    );
  };

  return (
<aside className={`${isCollapsed ? "w-16" : "w-64"} min-h-screen sticky top-0 z-10 bg-card border-r border-border shadow-sm transition-[width] flex-shrink-0`}>
      <div className="p-4 overflow-hidden">
        <div className="flex items-center gap-3">
          {!isCollapsed && (
            <>
              <img src={nalLogo} alt="NAL" className="w-8 h-8 rounded object-cover" />
              <h1 className="text-xl font-semibold text-foreground whitespace-nowrap overflow-hidden text-ellipsis">NAL</h1>
            </>
          )}
          <div className="ml-auto" />
          <button
            aria-label="Toggle sidebar"
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="px-2 py-1 rounded-md hover:bg-accent text-foreground"
            title={isCollapsed ? ">>" : "<<"}
          >
            {isCollapsed ? "»»" : "««"}
          </button>
        </div>
      </div>
      
      <nav className="px-3 pb-6">
        <ul className="space-y-2">
          {navigation.map(renderNavigationItem)}
        </ul>
      </nav>
    </aside>
  );
}
