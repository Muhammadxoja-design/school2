import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useLocation } from "wouter";

interface HeaderProps {
  setSidebarOpen: (open: boolean) => void;
}

export function Header({ setSidebarOpen }: HeaderProps) {
  const [location] = useLocation();
  const [searchTerm, setSearchTerm] = useState("");

  const getPageTitle = () => {
    switch (location) {
      case "/":
        return "Bosh sahifa";
      case "/students":
        return "O'quvchilar";
      case "/attendance":
        return "Davomat";
      case "/school-info":
        return "Maktab ma'lumotlari";
      case "/analytics":
        return "Statistika";
      default:
        return "Bosh sahifa";
    }
  };

  const getPageSubtitle = () => {
    switch (location) {
      case "/":
        return "Maktab boshqaruv tizimiga xush kelibsiz";
      case "/students":
        return "O'quvchilar ro'yxati va ma'lumotlari";
      case "/attendance":
        return "Davomat kuzatuvi va boshqaruvi";
      case "/school-info":
        return "Ta'lim muassasasi haqida ma'lumot";
      case "/analytics":
        return "Maktab faoliyati statistikasi";
      default:
        return "Maktab boshqaruv tizimiga xush kelibsiz";
    }
  };

  return (
    <header className="bg-white shadow-sm border-b border-border p-6 sticky top-0 z-30 glass-effect">
      <div className="flex items-center justify-between animate-slide-up">
        <div className="flex items-center space-x-4">
          <button
            onClick={() => setSidebarOpen(true)}
            className="lg:hidden p-2 text-muted-foreground hover:text-foreground transition-colors"
            data-testid="button-open-sidebar"
          >
            <i className="fas fa-bars text-lg"></i>
          </button>
          <div>
            <h2 className="text-2xl font-bold text-foreground">{getPageTitle()}</h2>
            <p className="text-muted-foreground mt-1">{getPageSubtitle()}</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-4">
          {/* Search Bar */}
          <div className="relative animate-scale-in">
            <Input
              type="text"
              placeholder="Qidirish..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 w-64"
              data-testid="input-global-search"
            />
            <i className="fas fa-search absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground"></i>
          </div>
          
          {/* Notifications */}
          <Button
            variant="ghost"
            size="icon"
            className="relative animate-bounce-in"
            data-testid="button-notifications"
          >
            <i className="fas fa-bell text-lg"></i>
            <span className="absolute -top-1 -right-1 bg-destructive text-white text-xs rounded-full w-5 h-5 flex items-center justify-center animate-pulse">
              3
            </span>
          </Button>
          
          {/* Export Button */}
          <Button className="bg-success text-white hover:bg-success/90 animate-float" data-testid="button-export">
            <i className="fas fa-download mr-2"></i>
            Export
          </Button>
        </div>
      </div>
    </header>
  );
}
