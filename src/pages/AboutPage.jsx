import { Link } from 'react-router-dom';
import { ShieldCheck, Eye, Target, Award, ArrowRight } from 'lucide-react';
import { ORG_INFO, CERTIFICATIONS } from '../data/nttrustData';

export default function AboutPage() {
  return (
    <main id="main-content">
      {/* Page Header */}
      <section className="bg-cream border-b border-border py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-widest text-forest block mb-2">
            About Nttrust
          </span>
          <h1 className="font-heading text-3xl sm:text-5xl font-extrabold text-text-primary max-w-3xl">
            Transforming Lives Since 2020 Through Grassroots Action
          </h1>
          <p className="mt-4 text-base sm:text-lg text-text-secondary max-w-3xl leading-relaxed">
            {ORG_INFO.aboutSummary}
          </p>
        </div>
      </section>

      {/* Story + Image */}
      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6">
            <img
              src="/images/about-community.jpg"
              alt="Nttrust volunteers and community members"
              className="rounded-3xl border border-border shadow-md w-full aspect-[4/3] object-cover"
            />
          </div>
          <div className="lg:col-span-6 space-y-5">
            <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-text-primary">
              Our Journey &amp; Core Philosophy
            </h2>
            <p className="text-text-secondary leading-relaxed">
              Founded with a deep commitment to social equality, Nttrust bridges the gap between
              underprivileged communities and essential opportunities—free schooling, menstrual
              health, nutritious meals, and environmental sustainability.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="rounded-2xl bg-cream p-5 border border-border">
                <Eye className="h-6 w-6 text-forest mb-2" />
                <h3 className="font-heading text-base font-bold text-text-primary mb-1">Our Vision</h3>
                <p className="text-xs sm:text-sm text-text-secondary">{ORG_INFO.vision}</p>
              </div>
              <div className="rounded-2xl bg-cream p-5 border border-border">
                <Target className="h-6 w-6 text-terracotta mb-2" />
                <h3 className="font-heading text-base font-bold text-text-primary mb-1">Our Mission</h3>
                <p className="text-xs sm:text-sm text-text-secondary">{ORG_INFO.mission}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Registrations & Certifications */}
      <section id="certifications" className="bg-cream py-14 sm:py-20 border-t border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-forest block mb-2">
              Transparency &amp; Recognition
            </span>
            <h2 className="font-heading text-2xl sm:text-4xl font-extrabold text-text-primary">
              Verified Registrations &amp; Certifications
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {CERTIFICATIONS.map((cert) => (
              <div
                key={cert.title}
                className="rounded-2xl bg-white p-6 border border-border shadow-xs hover:shadow-md transition-shadow"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-soft-green text-forest">
                    {cert.year === 'Valid' || cert.year === 'Active' ? (
                      <ShieldCheck className="h-5 w-5" />
                    ) : (
                      <Award className="h-5 w-5" />
                    )}
                  </div>
                  <span className="rounded-full bg-soft-green px-3 py-0.5 text-xs font-bold text-forest-dark">
                    {cert.year}
                  </span>
                </div>
                <h3 className="font-heading text-lg font-bold text-text-primary">{cert.title}</h3>
                <p className="text-xs font-semibold text-terracotta mt-1">{cert.authority}</p>
                <p className="text-sm text-text-secondary mt-3 leading-relaxed">{cert.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              to="/donate"
              className="inline-flex items-center gap-2 rounded-xl bg-forest px-6 py-3.5 text-sm font-bold text-white hover:bg-forest-dark transition-colors"
            >
              Support With 80G Tax Exemption <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
