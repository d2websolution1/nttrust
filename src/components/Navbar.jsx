import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Heart, Menu, X } from 'lucide-react';
import { ORG_INFO } from '../data/nttrustData';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Programs', to: '/programs' },
  { label: 'Impact', to: '/impact' },
  { label: 'Team', to: '/team' },
  { label: 'Volunteer', to: '/volunteer' },
  { label: 'Contact', to: '/contact' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-border'
          : 'bg-cream/95 backdrop-blur-md border-b border-border/70'
      }`}
    >
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 sm:h-18 items-center justify-between gap-4">
          {/* Brand Logo */}
          <Link to="/" className="flex items-center group shrink-0 min-w-0">
            <img
              src="/images/nttrust-logo.png"
              alt={`${ORG_INFO.name} — Together for a Better Tomorrow`}
              className="h-9 sm:h-11 md:h-12 w-auto max-w-[190px] sm:max-w-none object-contain transition-transform duration-300 group-hover:scale-[1.02]"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors duration-200 ${
                    isActive
                      ? 'bg-soft-green text-forest-dark'
                      : 'text-text-secondary hover:text-text-primary hover:bg-cream-dark/70'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Desktop CTA + Mobile Toggle */}
          <div className="flex items-center gap-3">
            <Link
              to="/donate"
              className="hidden sm:inline-flex items-center gap-2 rounded-lg bg-forest px-4 py-2.5 text-sm font-bold text-white shadow-sm transition-all duration-200 hover:bg-forest-dark hover:-translate-y-0.5"
            >
              <Heart className="h-4 w-4 fill-current" />
              Donate Now
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="lg:hidden inline-flex items-center justify-center rounded-lg border border-border bg-white p-2 text-text-primary hover:bg-cream-dark transition-colors"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-border bg-white animate-fadeIn">
          <nav aria-label="Mobile Navigation" className="mx-auto max-w-7xl px-4 py-4 space-y-1">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `block px-4 py-2.5 rounded-lg text-sm font-semibold transition-colors ${
                    isActive
                      ? 'bg-soft-green text-forest-dark'
                      : 'text-text-secondary hover:bg-cream hover:text-text-primary'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <div className="pt-3 border-t border-border">
              <Link
                to="/donate"
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-forest px-4 py-3 text-sm font-bold text-white hover:bg-forest-dark transition-colors"
              >
                <Heart className="h-4 w-4 fill-current" />
                Donate via UPI / Bank
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
