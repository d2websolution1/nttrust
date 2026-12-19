import { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  Heart,
  Menu,
  X,
  ChevronDown,
  GraduationCap,
  Scissors,
  Stethoscope,
  HeartHandshake,
  Leaf,
  Users,
  ArrowRight,
} from 'lucide-react';
import { ORG_INFO } from '../data/nttrustData';
import { SERVICES_NAV_LIST } from '../data/servicesDetailData';

const SERVICE_ICONS = {
  education: GraduationCap,
  'women-empowerment': Scissors,
  healthcare: Stethoscope,
  'food-security': HeartHandshake,
  'green-warriors': Leaf,
  'community-welfare': Users,
};

const TOP_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
];

const END_LINKS = [
  { label: 'Impact', to: '/impact' },
  { label: 'Team', to: '/team' },
  { label: 'Volunteer', to: '/volunteer' },
  { label: 'Contact', to: '/contact' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef(null);
  const location = useLocation();

  const isServiceActive = location.pathname.startsWith('/services') || location.pathname === '/programs';

  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setServicesOpen(false);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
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
            {TOP_LINKS.map((item) => (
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

            {/* Services Dropdown */}
            <div
              ref={dropdownRef}
              className="relative"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <button
                type="button"
                onClick={() => setServicesOpen((prev) => !prev)}
                aria-expanded={servicesOpen}
                aria-haspopup="true"
                className={`inline-flex items-center gap-1 px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors duration-200 ${
                  isServiceActive
                    ? 'bg-soft-green text-forest-dark'
                    : 'text-text-secondary hover:text-text-primary hover:bg-cream-dark/70'
                }`}
              >
                Services
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-200 ${
                    servicesOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {servicesOpen && (
                <div className="absolute left-1/2 -translate-x-1/2 top-full pt-2 w-[340px] sm:w-[400px] animate-modalPopIn">
                  <div className="rounded-2xl bg-white border border-border shadow-xl p-2.5">
                    <div className="px-3 py-2 border-b border-border/70 mb-1.5 flex items-center justify-between">
                      <span className="text-[11px] font-bold uppercase tracking-widest text-forest">
                        Our Dedicated Services
                      </span>
                      <Link
                        to="/programs"
                        className="text-[11px] font-bold text-terracotta hover:underline inline-flex items-center gap-0.5"
                      >
                        All Programs <ArrowRight className="h-3 w-3" />
                      </Link>
                    </div>
                    <div className="space-y-1">
                      {SERVICES_NAV_LIST.map((srv) => {
                        const IconComp = SERVICE_ICONS[srv.slug] || HeartHandshake;
                        return (
                          <NavLink
                            key={srv.slug}
                            to={`/services/${srv.slug}`}
                            className={({ isActive }) =>
                              `flex items-center gap-3 rounded-xl px-3 py-2.5 transition-colors ${
                                isActive
                                  ? 'bg-soft-green text-forest-dark'
                                  : 'hover:bg-cream text-text-primary'
                              }`
                            }
                          >
                            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-soft-green text-forest">
                              <IconComp className="h-4 w-4" />
                            </div>
                            <div className="min-w-0">
                              <p className="text-sm font-bold leading-tight truncate">
                                {srv.shortTitle}
                              </p>
                              <p className="text-[11px] text-text-secondary truncate">
                                {srv.tag}
                              </p>
                            </div>
                          </NavLink>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {END_LINKS.map((item) => (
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
        <div className="lg:hidden border-t border-border bg-white animate-fadeIn max-h-[82vh] overflow-y-auto">
          <nav aria-label="Mobile Navigation" className="mx-auto max-w-7xl px-4 py-4 space-y-1">
            {TOP_LINKS.map((item) => (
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

            {/* Mobile Services Accordion */}
            <div>
              <button
                type="button"
                onClick={() => setMobileServicesOpen((prev) => !prev)}
                className={`flex w-full items-center justify-between px-4 py-2.5 rounded-lg text-sm font-semibold transition-colors ${
                  isServiceActive
                    ? 'bg-soft-green text-forest-dark'
                    : 'text-text-secondary hover:bg-cream hover:text-text-primary'
                }`}
              >
                <span>Services</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-200 ${
                    mobileServicesOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {mobileServicesOpen && (
                <div className="mt-1 ml-3 pl-3 border-l-2 border-muted-green space-y-1">
                  <NavLink
                    to="/programs"
                    className="block px-3 py-2 rounded-lg text-xs font-bold uppercase tracking-wider text-terracotta hover:bg-cream"
                  >
                    All Services Overview →
                  </NavLink>
                  {SERVICES_NAV_LIST.map((srv) => (
                    <NavLink
                      key={srv.slug}
                      to={`/services/${srv.slug}`}
                      className={({ isActive }) =>
                        `block px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                          isActive
                            ? 'bg-soft-green text-forest-dark font-semibold'
                            : 'text-text-secondary hover:bg-cream hover:text-text-primary'
                        }`
                      }
                    >
                      {srv.shortTitle}
                    </NavLink>
                  ))}
                </div>
              )}
            </div>

            {END_LINKS.map((item) => (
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
