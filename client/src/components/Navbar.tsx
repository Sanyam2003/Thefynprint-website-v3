import { Moon, Sun, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useTheme } from "./ThemeProvider";
import { Link, useLocation } from "wouter";
import LoginDialog from "./LoginDialog";
import { useState } from "react";

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [location] = useLocation();
  const [loginDialogOpen, setLoginDialogOpen] = useState(false);

  const navLinks = [
    { path: "/", label: "Home" },
    { path: "/categories", label: "Categories" },
    { path: "/assist", label: "Assist" },
    { path: "/daily-digest", label: "Daily Digest" },
  ];

  return (
    <nav className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4">
          <Link href="/">

            {/* 🎯 ADJUSTED LOGO WRAPPER: Removed padding/margin to make space for the clean logo */}
            <div className="flex items-center gap-2 cursor-pointer rounded-full p-0">

              <img
                  src="https://thefynprint.com/lovable-uploads/2d45625d-55cd-4172-b674-cd57c47842ef.png" // <-- RESTORED ORIGINAL LOGO URL
                  alt="The Fynprint Logo"
                  className="h-12 w-auto"
              />

              {/* Empty span is now correctly removed/ignored */}
              <span className="text-lg font-semibold"></span>
            </div>
          </Link>

          <div className="hidden md:flex flex-1 max-w-md mx-8">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search financial articles, guides..."
                className="w-full pl-9"
                data-testid="input-search"
              />
            </div>
          </div>

          <div className="flex items-center gap-2">
            {navLinks.map((link) => (
              <Link key={link.path} href={link.path}>
                <Button
                  variant={location === link.path ? "secondary" : "ghost"}
                  size="sm"
                  className="hidden sm:inline-flex"
                  data-testid={`link-${link.label.toLowerCase().replace(' ', '-')}`}
                >
                  {link.label}
                </Button>
              </Link>
            ))}

            <Button
              variant="ghost"
              size="icon"
              onClick={toggleTheme}
              aria-label="Toggle light/dark mode"
              aria-pressed={theme === "dark"}
              data-testid="button-theme-toggle"
              className="ml-2"
            >
              {theme === "light" ? (
                <Moon className="h-5 w-5 transition-transform duration-300" />
              ) : (
                <Sun className="h-5 w-5 transition-transform duration-300" />
              )}
            </Button>

            <Button
              size="sm"
              className="ml-2"
              onClick={() => setLoginDialogOpen(true)}
              data-testid="button-subscribe"
            >
              Subscribe / Login
            </Button>
          </div>
        </div>
      </div>

      <LoginDialog open={loginDialogOpen} onOpenChange={setLoginDialogOpen} />
    </nav>
  );
}
