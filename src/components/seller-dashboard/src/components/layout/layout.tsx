import { Sidebar } from "./sidebar";
import { SellerDashboardHeader } from "./SellerDashboardHeader";

interface LayoutProps {
  children: React.ReactNode;
}

export function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen bg-background flex">
      <Sidebar />
      <div className="flex-1 flex flex-col min-h-screen">
        <SellerDashboardHeader />
        <main className="flex-1 overflow-y-auto">
          <div className="mx-auto w-full max-w-7xl px-2 md:px-4 lg:px-6 py-4">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}