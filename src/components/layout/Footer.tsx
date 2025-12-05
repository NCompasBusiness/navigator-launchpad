import { Link } from "react-router-dom";

export function Footer() {
  return (
    <footer className="bg-cool-gray/30 border-t border-border/50">
      <div className="container py-16">
        <div className="max-w-5xl mx-auto space-y-10">
          {/* Brand and Mission */}
          <div className="text-center space-y-5">
            {/* Logo with network motif */}
            <div className="flex items-center justify-center gap-3">
              <div className="relative h-10 w-10">
                <div className="absolute inset-1 rounded-full gradient-navy shadow-md" />
                <div className="absolute top-0 left-1/2 -translate-x-1/2 h-2 w-2 rounded-full bg-medium-blue opacity-80" />
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 h-2 w-2 rounded-full bg-light-cyan opacity-80" />
                <div className="absolute top-1/2 left-0 -translate-y-1/2 h-2 w-2 rounded-full bg-medium-blue opacity-80" />
                <div className="absolute top-1/2 right-0 -translate-y-1/2 h-2 w-2 rounded-full bg-light-cyan opacity-80" />
              </div>
              <div className="flex flex-col items-start">
                <span className="text-xl font-bold text-deep-navy tracking-tight font-heading">
                  AI Navigator
                </span>
                <span className="text-xs text-medium-blue font-medium tracking-wide font-heading">
                  Collective
                </span>
              </div>
            </div>
            <p className="text-base text-cool-gray-foreground max-w-2xl mx-auto font-body leading-relaxed">
              Your collaborative partner in human-centered AI transformation.
              Guiding organizations through shared journeys of growth, synergy, and lasting change.
            </p>
          </div>

          {/* Navigation Links - Curved layout suggestion */}
          <nav className="flex flex-wrap justify-center gap-x-8 gap-y-3 text-sm font-heading">
            <Link
              to="/"
              className="text-cool-gray-foreground hover:text-deep-navy transition-colors duration-300"
            >
              Home
            </Link>
            <Link
              to="/membership"
              className="text-cool-gray-foreground hover:text-deep-navy transition-colors duration-300"
            >
              Membership
            </Link>
            <Link
              to="/navigator-pathway"
              className="text-cool-gray-foreground hover:text-deep-navy transition-colors duration-300"
            >
              The Navigator Pathway
            </Link>
            <Link
              to="/reserve"
              className="text-cool-gray-foreground hover:text-deep-navy transition-colors duration-300"
            >
              Reserve Your Spot
            </Link>
            <Link
              to="/faq"
              className="text-cool-gray-foreground hover:text-deep-navy transition-colors duration-300"
            >
              FAQ
            </Link>
          </nav>

          {/* Contact */}
          <div className="text-center">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 text-medium-blue hover:text-deep-navy transition-colors duration-300 font-heading font-medium"
            >
              <span>Connect With Us</span>
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </Link>
          </div>

          {/* Decorative curved separator */}
          <div className="relative py-4">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-border/30" />
            </div>
            <div className="relative flex justify-center">
              <div className="bg-cool-gray/30 px-4">
                <div className="flex gap-2">
                  <div className="h-2 w-2 rounded-full bg-medium-blue/40" />
                  <div className="h-2 w-2 rounded-full bg-light-cyan/40" />
                  <div className="h-2 w-2 rounded-full bg-deep-navy/40" />
                </div>
              </div>
            </div>
          </div>

          {/* Legal Links and Copyright */}
          <div className="space-y-4">
            <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs font-heading text-muted-foreground">
              <a
                href="#"
                className="hover:text-deep-navy transition-colors duration-300"
              >
                Privacy Policy
              </a>
              <a
                href="#"
                className="hover:text-deep-navy transition-colors duration-300"
              >
                Terms of Service
              </a>
              <a
                href="#"
                className="hover:text-deep-navy transition-colors duration-300"
              >
                Accessibility
              </a>
            </div>
            <p className="text-center text-xs text-muted-foreground font-body">
              &copy; {new Date().getFullYear()} AI Navigator Collective.
              Building collaborative pathways for human-AI harmony.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
