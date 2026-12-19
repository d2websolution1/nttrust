import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import {
  Heart,
  Users,
  ShieldCheck,
  GraduationCap,
  Scissors,
  Stethoscope,
  HeartHandshake,
  Leaf,
  ArrowRight,
  CheckCircle2,
  Eye,
  Target,
  Sparkles,
  MapPin,
  ZoomIn,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import AnimatedCounter from '../components/AnimatedCounter';
import Lightbox from '../components/Lightbox';
import {
  ORG_INFO,
  CREDENTIALS,
  IMPACT_STATS,
  PROGRAMS,
  COLLEGE_PARTNERS,
  GALLERY_ITEMS,
} from '../data/nttrustData';

const ICON_MAP = {
  GraduationCap,
  Scissors,
  Stethoscope,
  HeartHandshake,
  Leaf,
  Users,
};

const HERO_SLIDES = [
  {
    id: 'education',
    badge: 'Flagship Initiative • Transforming Lives Since 2020',
    title: 'Empowering Lives Through Dignity, Education & Care',
    subtitle:
      'Free primary schooling, 200+ smart digital classrooms, and evening learning centers helping 5,000+ underprivileged children build a brighter tomorrow.',
    image: '/images/hero-education.jpg',
    serviceLink: '/services/education',
    serviceLabel: 'Explore Education Program',
  },
  {
    id: 'women-empowerment',
    badge: 'Livelihood & Dignity • 1,00,000+ Sanitary Pads',
    title: 'Fostering Self-Reliance & Menstrual Health for Women',
    subtitle:
      '100+ annual menstrual health camps, vocational tailoring hubs, and e-commerce pathways equipping women for financial independence.',
    image: '/images/women-empowerment.jpg',
    serviceLink: '/services/women-empowerment',
    serviceLabel: 'Explore Women Empowerment',
  },
  {
    id: 'food-security',
    badge: 'Nutrition & Care • Weekly Community Kitchens',
    title: 'Nourishing Futures With Weekly Meals & Ration Drives',
    subtitle:
      'Serving hot, freshly prepared nutritious meals, monthly dry ration kits, and baby nutrition packs to vulnerable families across Ghaziabad & NCR.',
    image: '/images/food-drive.jpg',
    serviceLink: '/services/food-security',
    serviceLabel: 'Explore Food Security Drive',
  },
  {
    id: 'green-warriors',
    badge: 'Green Warriors • 120 Solar Schools & 500+ Rainwater Units',
    title: 'Building Climate-Resilient Schools & Green Communities',
    subtitle:
      'Recycling 25 metric tons monthly, planting thousands of native saplings, and engaging 1M+ students in environmental action.',
    image: '/images/green-warriors.jpg',
    serviceLink: '/services/green-warriors',
    serviceLabel: 'Explore Green Warriors',
  },
  {
    id: 'healthcare',
    badge: 'Public Health • Free Medical & Hygiene Camps',
    title: 'Bringing Accessible Healthcare to Every Neighborhood',
    subtitle:
      'Doctor-led health checkup camps, essential OTC medicine kits, and life-saving CPR & first-aid workshops for underserved families.',
    image: '/images/healthcare-camp.jpg',
    serviceLink: '/services/healthcare',
    serviceLabel: 'Explore Healthcare Camps',
  },
];

const MARQUEE_ITEMS = [
  '12A & 80G Tax Exempt',
  'CSR-1 Compliant NGO',
  '5,000+ Students Funded',
  '1,00,000+ Sanitary Pads Distributed',
  '200+ Smart Digital Classrooms',
  '120 Solar-Powered Schools',
  'Weekly Nutritious Meal Drives',
  'Ghaziabad & Delhi NCR',
];

export default function HomePage() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [lightboxItem, setLightboxItem] = useState(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(nextSlide, 5000);
    return () => clearInterval(timer);
  }, [isPaused, nextSlide]);

  const categories = ['All', ...new Set(GALLERY_ITEMS.map((g) => g.category))];
  const filteredGallery =
    activeCategory === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((g) => g.category === activeCategory);

  const slide = HERO_SLIDES[currentSlide];

  return (
    <main id="main-content">
      {/* 1. FULL-VIEWPORT AUTO-SCROLLING HERO BANNER SLIDER */}
      <section
        className="relative min-h-[78vh] sm:min-h-[84vh] flex items-center overflow-hidden bg-[#06120C] text-white"
        aria-labelledby="hero-heading"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {/* Background Slides with Smooth Crossfade & Ken Burns Zoom */}
        {HERO_SLIDES.map((s, idx) => (
          <div
            key={s.id}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              idx === currentSlide ? 'opacity-100 z-0' : 'opacity-0 -z-10'
            }`}
          >
            <img
              src={s.image}
              alt={s.title}
              className={`h-full w-full object-cover transition-transform duration-[6000ms] ease-out ${
                idx === currentSlide ? 'scale-105' : 'scale-100'
              }`}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#06120C]/92 via-[#06120C]/75 to-[#06120C]/35" />
          </div>
        ))}

        {/* Hero Foreground Content */}
        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            {/* Left 8 Cols - Animated Banner Text */}
            <div key={slide.id} className="lg:col-span-8 animate-slideUp">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-mustard-light mb-5">
                <Sparkles className="h-3.5 w-3.5 text-mustard" />
                {slide.badge}
              </span>

              <h1
                id="hero-heading"
                className="font-heading text-3xl sm:text-5xl lg:text-[3.4rem] font-extrabold tracking-tight text-white leading-[1.12] max-w-3xl"
              >
                {slide.title}
              </h1>

              <p className="mt-5 text-base sm:text-lg text-white/85 max-w-2xl leading-relaxed">
                {slide.subtitle}
              </p>

              <div className="mt-8 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3.5">
                <Link
                  to="/donate"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-mustard px-6 py-3.5 text-sm sm:text-base font-extrabold text-text-primary shadow-lg transition-all duration-200 hover:bg-mustard-light hover:-translate-y-0.5"
                >
                  <Heart className="h-4 w-4 fill-current" />
                  Donate via UPI
                </Link>
                <Link
                  to="/volunteer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-white/40 bg-white/10 backdrop-blur-xs px-6 py-3 text-sm sm:text-base font-bold text-white transition-all duration-200 hover:bg-white/20 hover:-translate-y-0.5"
                >
                  <Users className="h-4 w-4" />
                  Volunteer With Us
                </Link>
                <Link
                  to={slide.serviceLink}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl px-4 py-3 text-sm font-bold text-mustard-light hover:text-white transition-colors"
                >
                  {slide.serviceLabel} <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              {/* Trust Badges Row */}
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm font-semibold text-white/80">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="h-4 w-4 text-mustard-light" />
                  12A &amp; 80G Certified
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="h-4 w-4 text-mustard-light" />
                  CSR-1 Registered
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-4 w-4 text-mustard-light" />
                  {ORG_INFO.location}
                </span>
              </div>
            </div>

            {/* Right 4 Cols - Floating Glass Impact Summary Card */}
            <div className="hidden lg:block lg:col-span-4 animate-fadeIn">
              <div className="rounded-3xl bg-white/10 backdrop-blur-md border border-white/20 p-6 shadow-2xl space-y-4">
                <span className="text-[11px] font-bold uppercase tracking-widest text-mustard-light">
                  Live Grassroots Impact
                </span>
                <h2 className="font-heading text-xl font-extrabold text-white">
                  {ORG_INFO.name} — {ORG_INFO.tagline}
                </h2>
                <div className="grid grid-cols-2 gap-3 pt-1">
                  <div className="rounded-2xl bg-[#0B1E15]/80 p-4 border border-white/10">
                    <p className="font-heading text-2xl font-extrabold text-mustard-light">5,000+</p>
                    <p className="text-xs text-white/75 mt-0.5">Students Funded</p>
                  </div>
                  <div className="rounded-2xl bg-[#0B1E15]/80 p-4 border border-white/10">
                    <p className="font-heading text-2xl font-extrabold text-mustard-light">1 Lakh+</p>
                    <p className="text-xs text-white/75 mt-0.5">Pads Shared</p>
                  </div>
                  <div className="rounded-2xl bg-[#0B1E15]/80 p-4 border border-white/10">
                    <p className="font-heading text-2xl font-extrabold text-mustard-light">200+</p>
                    <p className="text-xs text-white/75 mt-0.5">Smart Classrooms</p>
                  </div>
                  <div className="rounded-2xl bg-[#0B1E15]/80 p-4 border border-white/10">
                    <p className="font-heading text-2xl font-extrabold text-mustard-light">120</p>
                    <p className="text-xs text-white/75 mt-0.5">Solar Schools</p>
                  </div>
                </div>
                <Link
                  to="/impact"
                  className="flex items-center justify-between rounded-xl bg-white/10 px-4 py-3 text-xs font-bold text-white hover:bg-white/20 transition-colors"
                >
                  <span>View Full Impact Report</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Slider Prev / Next Controls */}
        <button
          type="button"
          onClick={prevSlide}
          aria-label="Previous hero banner"
          className="hidden sm:flex absolute left-4 top-1/2 -translate-y-1/2 z-20 h-11 w-11 items-center justify-center rounded-full bg-black/40 border border-white/20 text-white backdrop-blur-sm hover:bg-forest transition-colors"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          onClick={nextSlide}
          aria-label="Next hero banner"
          className="hidden sm:flex absolute right-4 top-1/2 -translate-y-1/2 z-20 h-11 w-11 items-center justify-center rounded-full bg-black/40 border border-white/20 text-white backdrop-blur-sm hover:bg-forest transition-colors"
        >
          <ChevronRight className="h-5 w-5" />
        </button>

        {/* Bottom Slide Dots */}
        <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
          {HERO_SLIDES.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setCurrentSlide(idx)}
              aria-label={`Go to slide ${idx + 1}: ${s.title}`}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                idx === currentSlide
                  ? 'w-8 bg-mustard'
                  : 'w-2.5 bg-white/45 hover:bg-white/80'
              }`}
            />
          ))}
        </div>
      </section>

      {/* AUTO-SCROLLING MARQUEE TICKER */}
      <div className="bg-forest-dark text-white py-3 overflow-hidden border-y border-white/10">
        <div className="animate-marquee items-center gap-8 text-xs sm:text-sm font-bold uppercase tracking-wider">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
            <span key={`${item}-${i}`} className="inline-flex items-center gap-3 whitespace-nowrap">
              <span className="h-1.5 w-1.5 rounded-full bg-mustard" />
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* 2. CREDENTIALS STRIP */}
      <section className="bg-soft-green border-b border-muted-green py-5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {CREDENTIALS.map((cred) => (
              <div key={cred.label} className="flex items-center gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-forest border border-muted-green shadow-2xs">
                  <ShieldCheck className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-xs sm:text-sm font-bold text-text-primary leading-tight">
                    {cred.label}
                  </p>
                  <p className="text-[11px] font-medium text-text-secondary">{cred.sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. ABOUT / VISION & MISSION */}
      <section className="bg-white py-14 sm:py-20" aria-labelledby="about-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-widest text-forest block mb-2">
                About Our Organization
              </span>
              <h2
                id="about-heading"
                className="font-heading text-2xl sm:text-4xl font-extrabold text-text-primary"
              >
                Rooted in Compassion, Driven by Collective Action
              </h2>
            </div>
            <Link
              to="/about"
              className="inline-flex items-center gap-2 text-sm font-bold text-forest hover:text-forest-dark transition-colors shrink-0"
            >
              Learn More About Our Journey &amp; Values
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {/* Vision Card */}
            <div className="group rounded-2xl bg-cream p-7 sm:p-8 border border-border transition-all duration-300 hover:-translate-y-1 hover:shadow-md hover:border-muted-green">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-soft-green text-forest mb-5 transition-transform duration-300 group-hover:scale-110">
                <Eye className="h-6 w-6" />
              </div>
              <span className="text-xs font-bold uppercase tracking-widest text-terracotta block mb-1.5">
                Future Aspiration
              </span>
              <h3 className="font-heading text-xl sm:text-2xl font-bold text-text-primary mb-3">
                Our Vision
              </h3>
              <p className="text-text-secondary leading-relaxed">{ORG_INFO.vision}</p>
            </div>

            {/* Mission Card */}
            <div className="group rounded-2xl bg-cream p-7 sm:p-8 border border-border transition-all duration-300 hover:-translate-y-1 hover:shadow-md hover:border-muted-green">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-soft-green text-forest mb-5 transition-transform duration-300 group-hover:scale-110">
                <Target className="h-6 w-6" />
              </div>
              <span className="text-xs font-bold uppercase tracking-widest text-terracotta block mb-1.5">
                Core Purpose
              </span>
              <h3 className="font-heading text-xl sm:text-2xl font-bold text-text-primary mb-3">
                Our Mission
              </h3>
              <p className="text-text-secondary leading-relaxed">{ORG_INFO.mission}</p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. IMPACT STATS COUNTER STRIP */}
      <section className="bg-[#0B1E15] text-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-6 sm:gap-8 lg:grid-cols-4 text-center">
            {IMPACT_STATS.map((stat) => (
              <div key={stat.label} className="space-y-1.5">
                <p className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-mustard-light">
                  <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                </p>
                <p className="font-heading text-sm sm:text-base font-bold text-white">
                  {stat.label}
                </p>
                <p className="text-xs text-white/65">{stat.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. CORE PROGRAMS & INITIATIVES */}
      <section className="bg-cream py-16 sm:py-20" aria-labelledby="programs-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-forest block mb-2">
              Core Outreach &amp; Community Activities
            </span>
            <h2
              id="programs-heading"
              className="font-heading text-2xl sm:text-4xl font-extrabold text-text-primary"
            >
              Our Programs &amp; Grassroots Initiatives
            </h2>
            <p className="mt-3 text-text-secondary">
              Every initiative is built with community ownership, measurable outcomes, and lasting dignity.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {PROGRAMS.map((prog) => {
              const IconComp = ICON_MAP[prog.iconName] || HeartHandshake;
              return (
                <article
                  key={prog.id}
                  className="group flex flex-col overflow-hidden rounded-2xl bg-white border border-border shadow-xs transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg hover:border-muted-green"
                >
                  <div className="relative h-52 overflow-hidden">
                    <img
                      src={prog.image}
                      alt={prog.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
                    <span className="absolute top-3.5 left-3.5 rounded-full bg-white/95 backdrop-blur-xs px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-forest-dark shadow-xs">
                      {prog.tag}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-soft-green text-forest transition-colors duration-200 group-hover:bg-forest group-hover:text-white">
                        <IconComp className="h-5 w-5" />
                      </div>
                      <h3 className="font-heading text-lg font-bold text-text-primary leading-snug">
                        {prog.title}
                      </h3>
                    </div>

                    <p className="text-sm text-text-secondary leading-relaxed mb-4">
                      {prog.description}
                    </p>

                    <ul className="space-y-1.5 text-xs text-text-secondary mb-6 flex-1">
                      {prog.highlights.slice(0, 3).map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <CheckCircle2 className="h-3.5 w-3.5 text-forest shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="pt-4 border-t border-border flex items-center justify-between">
                      <span className="text-xs font-semibold text-terracotta">
                        {prog.location}
                      </span>
                      <Link
                        to={`/services/${prog.id}`}
                        className="inline-flex items-center gap-1 text-sm font-bold text-forest group-hover:text-terracotta transition-colors"
                      >
                        Explore <ArrowRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. FEATURED INITIATIVE SPOTLIGHT (WOMEN EMPOWERMENT) */}
      <section className="bg-white py-16 sm:py-20 border-y border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-3xl border border-border shadow-md group">
                <img
                  src="/images/women-empowerment.jpg"
                  alt="Nttrust Women's Empowerment & Vocational Training Hub"
                  className="w-full aspect-[4/3] object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            </div>

            <div className="lg:col-span-6 space-y-5">
              <span className="inline-block rounded-full bg-soft-green border border-muted-green px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-forest-dark">
                Vocational Training &amp; Livelihoods
              </span>
              <h2 className="font-heading text-2xl sm:text-4xl font-extrabold text-text-primary leading-tight">
                Fostering Self-Reliance Through Skills &amp; Menstrual Health
              </h2>
              <p className="text-text-secondary leading-relaxed">
                When women build skills and access dignified healthcare, families thrive and entire
                communities flourish. Our empowerment hubs combine vocational tailoring, women
                entrepreneurship, and menstrual hygiene outreach.
              </p>

              <div className="space-y-3 pt-2">
                {[
                  {
                    title: '1,00,000+ Sanitary Pads Distributed',
                    desc: '100+ menstrual health awareness camps conducted annually across communities.',
                  },
                  {
                    title: 'Vocational Sewing & E-Commerce Pathways',
                    desc: 'Hands-on tailoring skills and market access for women entrepreneurs.',
                  },
                  {
                    title: '350+ Support & Counseling Cases Resolved',
                    desc: 'Safe, supportive community circles fostering confidence and independence.',
                  },
                ].map((pt) => (
                  <div
                    key={pt.title}
                    className="flex items-start gap-3 rounded-xl bg-cream p-3.5 border border-border"
                  >
                    <CheckCircle2 className="h-5 w-5 text-forest shrink-0 mt-0.5" />
                    <div>
                      <p className="font-heading text-sm font-bold text-text-primary">{pt.title}</p>
                      <p className="text-xs text-text-secondary mt-0.5">{pt.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-2 flex flex-wrap gap-3">
                <Link
                  to="/volunteer"
                  className="inline-flex items-center gap-2 rounded-xl bg-terracotta px-5 py-3 text-sm font-bold text-white hover:bg-terracotta-dark transition-colors"
                >
                  Get Enrolled / Volunteer
                </Link>
                <Link
                  to="/programs"
                  className="inline-flex items-center gap-2 rounded-xl border border-border bg-white px-5 py-3 text-sm font-bold text-text-primary hover:bg-cream-dark transition-colors"
                >
                  View All Programs
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. PHOTOGRAPHIC FIELD GALLERY */}
      <section className="bg-cream py-16 sm:py-20" aria-labelledby="gallery-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-forest block mb-2">
                Photographic Field Archive
              </span>
              <h2
                id="gallery-heading"
                className="font-heading text-2xl sm:text-4xl font-extrabold text-text-primary"
              >
                Moments of Impact on the Ground
              </h2>
              <p className="mt-2 text-sm text-text-secondary">
                Click any photo to inspect full frame.
              </p>
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-all ${
                    activeCategory === cat
                      ? 'bg-forest text-white shadow-xs'
                      : 'bg-white text-text-secondary border border-border hover:bg-soft-green hover:text-forest-dark'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredGallery.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxItem(item)}
                className="group relative overflow-hidden rounded-2xl bg-white border border-border text-left shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-center justify-center">
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3.5 py-1.5 text-xs font-bold text-text-primary shadow-sm">
                      <ZoomIn className="h-3.5 w-3.5" /> Inspect
                    </span>
                  </div>
                </div>
                <div className="p-4">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-forest">
                    {item.category}
                  </span>
                  <h3 className="font-heading text-base font-bold text-text-primary mt-0.5">
                    {item.title}
                  </h3>
                  <p className="text-xs text-text-secondary mt-1 line-clamp-2">{item.caption}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 8. COMMUNITY VOICES / STORIES OF CHANGE */}
      <section className="bg-white py-16 sm:py-20 border-t border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-forest block mb-2">
              Community Voices
            </span>
            <h2 className="font-heading text-2xl sm:text-4xl font-extrabold text-text-primary">
              Stories of Hope &amp; Grassroots Transformation
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              {
                quote:
                  'My daughter now attends Nttrust’s free primary classes every day with proper books and uniform. She dreams of becoming a teacher.',
                name: 'Sunita Devi',
                role: 'Parent, Nandgram Community Center',
              },
              {
                quote:
                  'Through the vocational tailoring hub, I learned garment stitching and now earn a steady income from home to support my family.',
                name: 'Rekha Sharma',
                role: 'Women Empowerment Beneficiary',
              },
              {
                quote:
                  'Interning with Nttrust gave me real field experience—from teaching in slum classrooms to organizing Green Warriors plantation drives.',
                name: 'Aman Verma',
                role: 'College Intern, Amity University',
              },
            ].map((story) => (
              <div
                key={story.name}
                className="rounded-2xl bg-cream p-6 sm:p-7 border border-border flex flex-col justify-between hover:shadow-md transition-shadow"
              >
                <p className="text-sm sm:text-base text-text-primary leading-relaxed italic">
                  &ldquo;{story.quote}&rdquo;
                </p>
                <div className="mt-5 pt-4 border-t border-border">
                  <p className="font-heading text-sm font-bold text-forest-dark">{story.name}</p>
                  <p className="text-xs text-text-secondary">{story.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. DONOR & VOLUNTEER QUICK FAQ */}
      <section className="bg-cream py-14 sm:py-18 border-t border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-forest block mb-2">
              Common Questions
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-text-primary">
              Transparency &amp; How You Can Help
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {[
              {
                q: 'Are donations to Nttrust eligible for 80G tax exemption?',
                a: 'Yes. Nttrust holds valid 12A and 80G registrations. Donors receive official tax-exemption receipts on request.',
              },
              {
                q: 'Can college students join as interns or weekend volunteers?',
                a: 'Absolutely. Students from Amity, Sunder Deep, IME, ITS, LR College, and other institutions receive certificates and Letters of Recommendation.',
              },
              {
                q: 'Can we donate clothes, books, or dry rations instead of money?',
                a: 'Yes! Visit our Donate page to see accepted material items including notebooks, seasonal clothes, dry rations, and medical kits.',
              },
              {
                q: 'How can corporates partner for CSR projects?',
                a: 'We are CSR-1 compliant and collaborate on smart classrooms, solar schools, rainwater harvesting, and menstrual health camps.',
              },
            ].map((faq) => (
              <div key={faq.q} className="rounded-2xl bg-white p-6 border border-border">
                <h3 className="font-heading text-base font-bold text-text-primary mb-2">{faq.q}</h3>
                <p className="text-sm text-text-secondary leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. COLLEGE PARTNERS STRIP */}
      <section className="bg-soft-green border-y border-muted-green py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-forest-dark mb-5">
            Active Youth &amp; University Internship Partners
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-5">
            {COLLEGE_PARTNERS.map((college) => (
              <span
                key={college}
                className="rounded-xl bg-white border border-muted-green px-4 py-2 text-xs sm:text-sm font-bold text-text-primary shadow-2xs"
              >
                {college}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 9. GET INVOLVED CTA BANNER */}
      <section
        className="bg-navy py-14 sm:py-18 text-white text-center"
        aria-labelledby="get-involved-heading"
      >
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-widest text-mustard block mb-2">
            Be Part of the Change
          </span>
          <h2
            id="get-involved-heading"
            className="font-heading text-2xl sm:text-4xl font-extrabold text-white"
          >
            Support Nttrust in Building a Dignified Future
          </h2>
          <p className="mt-3 text-sm sm:text-base text-white/85 max-w-2xl mx-auto">
            Your contribution—whether through a tax-exempt 80G donation, material supplies, or
            volunteering your time—directly empowers children and families.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/donate"
              className="inline-flex items-center gap-2 rounded-xl bg-mustard px-6 py-3.5 text-sm sm:text-base font-extrabold text-text-primary shadow-sm hover:bg-mustard-light transition-colors"
            >
              <Heart className="h-4 w-4 fill-current" />
              Donate Now (80G Exempt)
            </Link>
            <Link
              to="/volunteer"
              className="inline-flex items-center gap-2 rounded-xl border-2 border-white/40 bg-white/10 px-6 py-3 text-sm sm:text-base font-bold text-white hover:bg-white/20 transition-colors"
            >
              Join as Volunteer / Intern
            </Link>
          </div>
        </div>
      </section>

      <Lightbox item={lightboxItem} onClose={() => setLightboxItem(null)} />
    </main>
  );
}
