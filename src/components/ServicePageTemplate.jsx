import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Heart,
  MapPin,
  Users,
  Sparkles,
} from 'lucide-react';
import { SERVICES_NAV_LIST } from '../data/servicesDetailData';

export default function ServicePageTemplate({ service }) {
  const relatedServices = SERVICES_NAV_LIST.filter((s) => s.slug !== service.slug).slice(0, 3);

  return (
    <main id="main-content">
      {/* Breadcrumb + Editorial Hero */}
      <section className="bg-cream border-b border-border py-10 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-text-secondary mb-5">
            <Link to="/" className="hover:text-forest transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link to="/programs" className="hover:text-forest transition-colors">
              Services
            </Link>
            <span>/</span>
            <span className="text-forest-dark font-bold">{service.shortTitle}</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7 animate-slideUp">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-soft-green border border-muted-green px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-forest-dark mb-4">
                <Sparkles className="h-3.5 w-3.5 text-mustard" />
                {service.tag}
              </span>
              <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-text-primary leading-tight">
                {service.title}
              </h1>
              <p className="mt-4 text-base sm:text-lg text-text-secondary leading-relaxed max-w-2xl">
                {service.heroSubtitle}
              </p>

              <div className="mt-5 inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-terracotta">
                <MapPin className="h-4 w-4 shrink-0" />
                {service.location}
              </div>

              <div className="mt-7 flex flex-col sm:flex-row flex-wrap gap-3">
                <Link
                  to="/donate"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-forest px-6 py-3.5 text-sm font-bold text-white shadow-sm hover:bg-forest-dark transition-all"
                >
                  <Heart className="h-4 w-4 fill-current" />
                  Sponsor This Initiative
                </Link>
                <Link
                  to="/volunteer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-navy bg-white px-6 py-3 text-sm font-bold text-navy-dark hover:bg-soft-green transition-all"
                >
                  <Users className="h-4 w-4" />
                  Volunteer for This Cause
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-3xl bg-white p-3 border border-border shadow-md">
                <div className="overflow-hidden rounded-2xl aspect-[4/3]">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Metrics Bar */}
      <section className="bg-[#0B1E15] text-white py-10 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
            {service.metrics.map((m) => (
              <div key={m.label} className="rounded-2xl bg-[#112A1E] border border-white/10 p-5">
                <p className="font-heading text-2xl sm:text-3xl font-extrabold text-mustard-light">
                  {m.value}
                </p>
                <p className="text-xs sm:text-sm font-semibold text-white/85 mt-1">{m.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Overview + Highlights + Support Card */}
      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-7 space-y-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-forest block mb-2">
                  About This Program
                </span>
                <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-text-primary">
                  How We Create Lasting Impact
                </h2>
                <p className="mt-3 text-text-secondary leading-relaxed">{service.overview}</p>
              </div>

              <div className="space-y-3">
                <h3 className="font-heading text-lg font-bold text-text-primary">
                  Key Program Highlights
                </h3>
                {service.highlights.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-3 rounded-xl bg-cream p-4 border border-border"
                  >
                    <CheckCircle2 className="h-5 w-5 text-forest shrink-0 mt-0.5" />
                    <span className="text-sm text-text-primary">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Sidebar Support Card */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl bg-soft-green border border-muted-green p-7 sm:p-8 sticky top-24 space-y-5">
                <span className="inline-block rounded-full bg-white px-3 py-1 text-xs font-bold uppercase tracking-wider text-forest-dark border border-muted-green">
                  Take Action Today
                </span>
                <h3 className="font-heading text-2xl font-extrabold text-text-primary">
                  How You Can Support
                </h3>
                <ul className="space-y-3 text-sm text-text-primary">
                  {service.supportWays.map((way) => (
                    <li key={way} className="flex items-start gap-2.5">
                      <CheckCircle2 className="h-4 w-4 text-forest shrink-0 mt-1" />
                      <span>{way}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-3 space-y-3">
                  <Link
                    to="/donate"
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-forest py-3.5 text-sm font-bold text-white hover:bg-forest-dark transition-colors"
                  >
                    <Heart className="h-4 w-4 fill-current" />
                    Donate Now (80G Tax Exempt)
                  </Link>
                  <Link
                    to="/contact"
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-white border border-border py-3 text-sm font-bold text-text-primary hover:bg-cream transition-colors"
                  >
                    Partner / CSR Inquiry
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* 3-Step Grassroots Workflow */}
          <div className="mt-16 pt-12 border-t border-border">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <span className="text-xs font-bold uppercase tracking-widest text-forest block mb-2">
                Our Field Process
              </span>
              <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-text-primary">
                3-Step Grassroots Execution
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {service.workflow.map((w) => (
                <div
                  key={w.step}
                  className="rounded-2xl bg-cream p-6 border border-border hover:border-muted-green transition-colors"
                >
                  <span className="font-heading text-3xl font-extrabold text-forest/30 block mb-2">
                    {w.step}
                  </span>
                  <h3 className="font-heading text-lg font-bold text-text-primary mb-2">
                    {w.title}
                  </h3>
                  <p className="text-sm text-text-secondary leading-relaxed">{w.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Field Accountability & Quick FAQs */}
          <div className="mt-16 pt-12 border-t border-border grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 rounded-3xl bg-[#0B1E15] text-white p-7 sm:p-8">
              <span className="text-xs font-bold uppercase tracking-widest text-mustard block mb-2">
                100% Grassroots Accountability
              </span>
              <h3 className="font-heading text-2xl font-extrabold mb-3">
                Transparent Impact Reporting
              </h3>
              <p className="text-sm text-white/80 leading-relaxed mb-5">
                Every rupee and material donation for <strong>{service.shortTitle}</strong> is
                tracked by our field coordinators and eligible for 80G tax exemption.
              </p>
              <Link
                to="/impact"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-mustard-light hover:underline"
              >
                View Full Impact Metrics <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="lg:col-span-7 space-y-4">
              <h3 className="font-heading text-xl font-extrabold text-text-primary">
                Frequently Asked Questions
              </h3>
              {[
                {
                  q: `How can I directly contribute to ${service.shortTitle}?`,
                  a: 'You can sponsor via UPI/Bank Transfer on our Donate page, donate in-kind supplies, or join our field drives as a volunteer.',
                },
                {
                  q: 'Will I receive an 80G tax-exemption receipt for sponsoring this program?',
                  a: 'Yes! Nttrust is 12A and 80G certified. Share your transaction details on htstrust@gmail.com to receive your official certificate.',
                },
                {
                  q: 'Can college students or corporate teams volunteer for this initiative?',
                  a: 'Yes, we organize weekday and weekend field sessions for individual volunteers, college interns, and corporate CSR groups.',
                },
              ].map((faq) => (
                <div key={faq.q} className="rounded-2xl bg-cream p-5 border border-border">
                  <p className="font-heading text-sm sm:text-base font-bold text-text-primary">
                    {faq.q}
                  </p>
                  <p className="text-xs sm:text-sm text-text-secondary mt-1.5 leading-relaxed">
                    {faq.a}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Explore Other Services */}
      <section className="bg-cream py-14 sm:py-16 border-t border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <h2 className="font-heading text-2xl font-extrabold text-text-primary">
              Explore Other Nttrust Services
            </h2>
            <Link
              to="/programs"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-forest hover:text-forest-dark"
            >
              <ArrowLeft className="h-4 w-4" /> View All Services
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedServices.map((rel) => (
              <Link
                key={rel.slug}
                to={`/services/${rel.slug}`}
                className="group rounded-2xl bg-white border border-border overflow-hidden shadow-xs hover:-translate-y-1 hover:shadow-md transition-all duration-300"
              >
                <div className="h-44 overflow-hidden">
                  <img
                    src={rel.image}
                    alt={rel.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-forest">
                    {rel.tag}
                  </span>
                  <h3 className="font-heading text-base font-bold text-text-primary mt-1">
                    {rel.title}
                  </h3>
                  <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-terracotta group-hover:text-forest">
                    Read More <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
