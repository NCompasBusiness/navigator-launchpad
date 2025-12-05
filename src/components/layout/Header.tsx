import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "Membership", path: "/membership" },
  { name: "The Navigator Pathway", path: "/navigator-pathway" },
  { name: "FAQ", path: "/faq" },
  { name: "Contact", path: "/contact" },
  { name: "Reserve Your Spot", path: "/reserve" },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/50 bg-card/95 backdrop-blur-md supports-[backdrop-filter]:bg-card/80">
      <div className="container flex h-18 items-center justify-between py-3">
        {/* Logo - Collaborative Network Motif */}
        <Link to="/" className="flex items-center gap-3 group">
          {/* Network node logo representation */}
          <div className="relative h-10 w-10">
            {/* Central guiding node */}
            <div className="absolute inset-1 rounded-full gradient-navy shadow-md" />
            {/* Surrounding collaborative nodes */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 h-2 w-2 rounded-full bg-medium-blue opacity-80" />
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 h-2 w-2 rounded-full bg-light-cyan opacity-80" />
            <div className="absolute top-1/2 left-0 -translate-y-1/2 h-2 w-2 rounded-full bg-medium-blue opacity-80" />
            <div className="absolute top-1/2 right-0 -translate-y-1/2 h-2 w-2 rounded-full bg-light-cyan opacity-80" />
          </div>
          <div className="flex flex-col">
            <span className="text-lg font-bold text-deep-navy tracking-tight leading-tight font-heading">
              AI Navigator
            </span>
            <span className="text-xs text-medium-blue font-medium tracking-wide font-heading">
              Collective
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`px-4 py-2 text-sm font-medium rounded-lg transition-all duration-300 font-heading ${
                isActive(link.path)
                  ? "bg-deep-navy text-white shadow-sm"
                  : "text-cool-gray-foreground hover:text-deep-navy hover:bg-cool-gray/50"
              }`}
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="lg:hidden p-2 rounded-lg hover:bg-cool-gray/50 transition-colors"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
        >
          {mobileMenuOpen ? (
            <X className="h-6 w-6 text-deep-navy" />
          ) : (
            <Menu className="h-6 w-6 text-deep-navy" />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-border/50 bg-card/98 backdrop-blur-md">
          <nav className="container py-4 flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setMobileMenuOpen(false)}
                className={`px-4 py-3 rounded-lg text-sm font-medium transition-all duration-300 font-heading ${
                  isActive(link.path)
                    ? "bg-deep-navy text-white"
                    : "text-cool-gray-foreground hover:bg-cool-gray/50 hover:text-deep-navy"
                }`}
              >
                {link.name}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
