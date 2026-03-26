import React, { ReactNode, useState } from "react";
import { useLocation, Link, Navigate, useNavigate } from "react-router-dom";
import {
  Home,
  List,
  Calendar,
  IndianRupee,
  MessageSquare,
  User,
  Settings,
  Menu,
  Bell,
  LogOut,
  ChevronDown,
  UserRound,
  X,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { ThemeSwitcher } from "@/components/ui/theme-switcher";
import { useAuth } from "@/contexts/AuthContext";
import { IconButton } from "@/components/ui/icon-button";

interface ProviderLayoutProps {
  children: ReactNode;
}

export function ProviderLayout({ children }: ProviderLayoutProps) {
  const location = useLocation();
  const currentRoute = location.pathname;
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  // Function to check if a route is active
  const isActive = (path: string) => {
    if (path === "/provider" && currentRoute === "/provider") {
      return true;
    }
    if (path !== "/provider" && currentRoute.startsWith(path)) {
      return true;
    }
    return false;
  };

  const navLinks = [
    { path: "/provider", name: "Dashboard", icon: Home },
    { path: "/provider/services", name: "My Services", icon: List },
    { path: "/provider/bookings", name: "Booking Requests", icon: Calendar },
    { path: "/provider/earnings", name: "Earnings", icon: IndianRupee },
    { path: "/provider/messages", name: "Messages", icon: MessageSquare },
    { path: "/provider/profile", name: "Profile", icon: User },
    { path: "/provider/settings", name: "Settings", icon: Settings },
  ];

  const NavLinks = () => (
    <>
      {navLinks.map((link) => (
        <Link
          key={link.path}
          to={link.path}
          className={`flex items-center space-x-2 px-3 py-2 rounded-lg ${
            isActive(link.path)
              ? "bg-primary text-primary-foreground"
              : "hover:bg-accent/50"
          }`}
          onClick={() => setIsMobileMenuOpen(false)}
        >
          <link.icon className="h-4 w-4" />
          <span>{link.name}</span>
        </Link>
      ))}
    </>
  );

  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-white dark:bg-slate-900 border-b dark:border-slate-800 py-4 sticky top-0 z-10">
        <div className="container flex items-center justify-between">
          {/* Left section: Mobile Menu + Logo */}
          <div className="flex items-center gap-4">
            {/* Mobile Menu */}
            <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
              <SheetTrigger asChild className="md:hidden">
                <Button variant="ghost" size="icon">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-[260px] p-0">
                <div className="flex flex-col h-full">
                  <div className="p-4 border-b">
                    <div className="flex items-center justify-between">
                      <h2 className="font-bold text-lg">Provider Portal</h2>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                  <nav className="flex-1 p-4 space-y-1">
                    <NavLinks />
                  </nav>
                </div>
              </SheetContent>
            </Sheet>

            {/* Brand */}
            <Link to="/" className="flex flex-col leading-tight">
              <span className="text-2xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-brand-400 to-brand-700">
                ServiceHive
              </span>
              <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                Marketplace
              </span>
            </Link>
          </div>

          {/* Right section (desktop nav or user actions) */}
          <nav className="hidden md:block">
            {/* Add global nav links or user menu here */}
          </nav>

          <div className="flex items-center space-x-2">
            {/* Theme Switcher for desktop */}
            <ThemeSwitcher className="hidden md:flex" />

            {isAuthenticated && user ? (
              <>
                <IconButton
                  variant="ghost"
                  size="icon"
                  icon={<Bell className="h-5 w-5" />}
                  aria-label="Notifications"
                />
                <IconButton
                  variant="ghost"
                  size="icon"
                  icon={<MessageSquare className="h-5 w-5" />}
                  aria-label="Messages"
                  onClick={() => navigate("/provider/messages")}  
                />

                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="ghost"
                      className="flex items-center gap-2 px-2"
                    >
                      <Avatar className="h-8 w-8">
                        <AvatarImage src={user.image} alt={user.name} />
                        <AvatarFallback>
                          {user.name?.charAt(0) || "U"}
                        </AvatarFallback>
                      </Avatar>
                      <div className="hidden md:flex flex-col items-start">
                        <span className="text-sm font-medium">{user.name}</span>
                        <span className="text-xs text-muted-foreground capitalize">
                          {user.role}
                        </span>
                      </div>
                      <ChevronDown className="h-4 w-4 text-muted-foreground" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-56">
                    <DropdownMenuLabel>My Account</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={() => navigate("/profile")}>
                      <User className="mr-2 h-4 w-4" />
                      <span>Profile</span>
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => navigate("/dashboard")}>
                      <User className="mr-2 h-4 w-4" />
                      <span>Dashboard</span>
                    </DropdownMenuItem>
                    {user.role === "user" && (
                      <DropdownMenuItem
                        onClick={() => navigate("/become-provider")}
                      >
                        <User className="mr-2 h-4 w-4" />
                        <span>Become a Provider</span>
                      </DropdownMenuItem>
                    )}
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={logout}>
                      <LogOut className="mr-2 h-4 w-4" />
                      <span>Log out</span>
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </>
            ) : (
              <>
                <Button variant="ghost" onClick={() => navigate("/login")}>
                  Log in
                </Button>
                <Button onClick={() => navigate("/register")}>Sign up</Button>
              </>
            )}
          </div>
        </div>
      </header>

      <div className="flex-1 container py-6 grid grid-cols-1 md:grid-cols-5 gap-6">
        <div className="hidden md:block md:col-span-1 space-y-4">
          <h3 className="font-medium text-lg mb-4">Provider Portal</h3>
          <nav className="space-y-1">
            <NavLinks />
          </nav>
        </div>

        <main className="md:col-span-4 col-span-1">{children}</main>
      </div>

      <footer className="bg-white dark:bg-slate-900 border-t dark:border-slate-800 py-4">
        <div className="container text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} Service Marketplace. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
