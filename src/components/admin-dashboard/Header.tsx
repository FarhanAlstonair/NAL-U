import React from "react";
import { Button } from "../ui/button";
import { Bell } from "lucide-react";

interface HeaderProps {
  adminName: string;
  onLogout: () => void;
}

export function Header({ adminName, onLogout }: HeaderProps) {
  return (
    <header className="bg-white shadow-sm border-b px-8 py-4">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold text-gray-900">Welcome back, {adminName}!</h1>
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="sm">
            <Bell className="w-4 h-4" />
          </Button>
          <Button variant="ghost" size="sm" onClick={onLogout}>
            Logout
          </Button>
        </div>
      </div>
    </header>
  );
}