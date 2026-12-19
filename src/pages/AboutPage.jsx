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

      {/* Core Values */}
      <section className="bg-soft-green border-t border-muted-green py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-forest-dark block mb-2">
              Our Guiding Principles
            </span>
            <h2 className="font-heading text-2xl sm:text-4xl font-extrabold text-text-primary">
              Core Values That Drive Every Action
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: 'Dignity First',
                desc: 'Every child, woman, and family is served with unconditional respect and empathy.',
              },
              {
                title: '100% Transparency',
                desc: '12A, 80G, and CSR-1 compliant operations with clear field accountability.',
              },
              {
                title: 'Youth Empowerment',
                desc: 'Mobilizing college interns and local volunteers as active agents of change.',
              },
              {
                title: 'Sustainable Impact',
                desc: 'Building long-term skills, solar schools, and self-reliant communities.',
              },
            ].map((val) => (
              <div key={val.title} className="rounded-2xl bg-white p-6 border border-muted-green shadow-2xs">
                <h3 className="font-heading text-lg font-bold text-forest-dark mb-2">{val.title}</h3>
                <p className="text-sm text-text-secondary leading-relaxed">{val.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Milestones Timeline */}
      <section className="bg-white py-14 sm:py-18 border-t border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-forest block mb-2">
              2020 – Present
            </span>
            <h2 className="font-heading text-2xl sm:text-4xl font-extrabold text-text-primary">
              Our Growth &amp; Key Milestones
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                year: '2020',
                title: 'Foundation & Relief',
                desc: 'Started grassroots pandemic relief, ration distribution, and community aid in Ghaziabad.',
              },
              {
                year: '2021–22',
                title: 'Education & Health',
                desc: 'Launched free slum schooling, menstrual health camps, and received humanitarian honors.',
              },
              {
                year: '2023–24',
                title: 'Scale & Green Action',
                desc: 'Expanded to 200+ smart classrooms, solar-powered schools, and rainwater harvesting.',
              },
              {
                year: '2025–26',
                title: '5,000+ Lives Empowered',
                desc: '1,00,000+ sanitary pads distributed and active partnerships with 5+ NCR colleges.',
              },
            ].map((m) => (
              <div key={m.year} className="rounded-2xl bg-cream p-6 border border-border">
                <span className="inline-block rounded-full bg-forest px-3 py-1 text-xs font-bold text-white mb-3">
                  {m.year}
                </span>
                <h3 className="font-heading text-lg font-bold text-text-primary mb-2">{m.title}</h3>
                <p className="text-sm text-text-secondary leading-relaxed">{m.desc}</p>
              </div>
            ))}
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
