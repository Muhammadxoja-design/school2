import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";

interface SidebarProps {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
}

export function Sidebar({ isOpen, setIsOpen }: SidebarProps) {
  const [location] = useLocation();

  const navItems = [
    { href: "/", label: "Bosh sahifa", icon: "fas fa-tachometer-alt" },
    { href: "/students", label: "O'quvchilar", icon: "fas fa-users" },
    { href: "/attendance", label: "Davomat", icon: "fas fa-calendar-check" },
    { href: "/school-info", label: "Maktab ma'lumotlari", icon: "fas fa-school" },
    { href: "/analytics", label: "Statistika", icon: "fas fa-chart-line" },
  ];

  return (
    <aside className={cn(
      "fixed inset-y-0 left-0 z-50 w-64 sidebar-gradient transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0",
      isOpen ? "translate-x-0" : "-translate-x-full"
    )}>
      {/* School Header */}
      <div className="p-6 border-b border-blue-800 animated-border">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-gradient-to-br from-white/20 to-white/10 rounded-xl flex items-center justify-center animate-glow">
              <i className="fas fa-graduation-cap text-white text-xl"></i>
            </div>
            <div>
              <h1 className="font-bold text-white text-lg">Maktab Tizimi</h1>
              <p className="text-blue-100 text-sm">Boshqaruv Paneli</p>
            </div>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="lg:hidden text-white hover:text-blue-200 transition-colors"
            data-testid="button-close-sidebar"
          >
            <i className="fas fa-times text-xl"></i>
          </button>
        </div>
      </div>

      {/* Navigation Menu */}
      <nav className="p-4 space-y-2">
        {navItems.map((item, index) => (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "flex items-center space-x-3 p-3 rounded-lg font-medium transition-all duration-300 animated-border stagger-animation",
              location === item.href
                ? "bg-white bg-opacity-20 text-white"
                : "text-blue-100 hover:bg-white hover:bg-opacity-10 hover:text-white"
            )}
            style={{ animationDelay: `${index * 0.1}s` }}
            data-testid={`link-nav-${item.label.toLowerCase().replace(/\s+/g, '-')}`}
          >
            <i className={`${item.icon} w-5`}></i>
            <span>{item.label}</span>
          </Link>
        ))}
      </nav>

      {/* User Profile Section */}
      <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-blue-800 bg-black/20">
        <div className="flex items-center space-x-3 animate-fade-in">
          <img 
            src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=60&h=60" 
            alt="Administrator" 
            className="w-10 h-10 rounded-full border-2 border-white shadow-md" 
          />
          <div className="flex-1 min-w-0">
            <p className="font-medium text-white text-sm">Administrator</p>
            <p className="text-blue-200 text-xs truncate">admin@school.uz</p>
          </div>
          <button className="text-blue-200 hover:text-white transition-colors" data-testid="button-settings">
            <i className="fas fa-cog"></i>
          </button>
        </div>
      </div>
    </aside>
  );
}
