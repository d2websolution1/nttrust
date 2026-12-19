import { useState } from 'react';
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

export default function HomePage() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [lightboxItem, setLightboxItem] = useState(null);

  const categories = ['All', ...new Set(GALLERY_ITEMS.map((g) => g.category))];
  const filteredGallery =
    activeCategory === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((g) => g.category === activeCategory);

  return (
    <main id="main-content">
      {/* 1. HERO SECTION */}
      <section
        className="relative overflow-hidden bg-cream text-text-primary pt-8 pb-14 sm:pt-12 sm:pb-16 lg:pt-14 lg:pb-20 border-b border-border"
        aria-labelledby="hero-heading"
      >
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-10">
            {/* Left 7 Cols */}
            <div className="lg:col-span-7 animate-slideUp">
              <span className="inline-flex items-center gap-2 rounded-full bg-soft-green border border-muted-green px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-forest-dark mb-5">
                <Sparkles className="h-3.5 w-3.5 text-mustard" />
                Join Our Grassroots Movement • {ORG_INFO.since}
              </span>

              <h1
                id="hero-heading"
                className="font-heading text-3xl sm:text-5xl lg:text-[3.25rem] font-extrabold tracking-tight text-text-primary leading-[1.15]"
              >
                Empowering Lives Through{' '}
                <span className="text-forest">Dignity, Education &amp; Care</span>
              </h1>

              <p className="mt-5 text-base sm:text-lg text-text-secondary max-w-2xl leading-relaxed">
                {ORG_INFO.aboutSummary}
              </p>

              <div className="mt-7 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 sm:gap-4">
                <Link
                  to="/donate"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-forest px-6 py-3.5 text-sm sm:text-base font-bold text-white shadow-sm transition-all duration-200 hover:bg-forest-dark hover:-translate-y-0.5"
                >
                  <Heart className="h-4 w-4 fill-current" />
                  Donate via UPI
                </Link>
                <Link
                  to="/volunteer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-navy bg-white px-6 py-3 text-sm sm:text-base font-bold text-navy-dark transition-all duration-200 hover:bg-soft-green hover:-translate-y-0.5"
                >
                  <Users className="h-4 w-4" />
                  Volunteer With Us
                </Link>
              </div>

              {/* Trust Badges Row */}
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-xs sm:text-sm font-semibold text-text-secondary">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="h-4 w-4 text-forest" />
                  12A &amp; 80G Certified
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="h-4 w-4 text-forest" />
                  CSR-1 Registered
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-4 w-4 text-terracotta" />
                  {ORG_INFO.location}
                </span>
              </div>
            </div>

            {/* Right 5 Cols - Editorial Photo Card */}
            <div className="lg:col-span-5 animate-fadeIn">
              <div className="relative rounded-3xl bg-white p-3 shadow-lg border border-border">
                <div className="relative overflow-hidden rounded-2xl aspect-[4/3] group">
                  <img
                    src="/images/hero-education.jpg"
                    alt="Nttrust free primary education classroom"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <span className="inline-block rounded-full bg-mustard px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-text-primary mb-1.5">
                      Flagship Initiative
                    </span>
                    <p className="font-heading text-base sm:text-lg font-bold leading-snug">
                      Free Schooling &amp; Smart Classrooms for 150+ Children
                    </p>
                  </div>
                </div>

                {/* Mini Stat Bar Inside Card */}
                <div className="mt-3 grid grid-cols-2 gap-3">
                  <div className="rounded-xl bg-soft-green px-4 py-3 border border-muted-green">
                    <p className="font-heading text-lg font-extrabold text-forest-dark">5,000+</p>
                    <p className="text-xs font-semibold text-text-secondary">Students Funded</p>
                  </div>
                  <div className="rounded-xl bg-cream px-4 py-3 border border-border">
                    <p className="font-heading text-lg font-extrabold text-terracotta">1 Lakh+</p>
                    <p className="text-xs font-semibold text-text-secondary">Sanitary Pads Shared</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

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
