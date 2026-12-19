import { Link } from 'react-router-dom';
import { CheckCircle2, MapPin, ArrowRight } from 'lucide-react';
import { PROGRAMS } from '../data/nttrustData';

export default function ProgramsPage() {
  return (
    <main id="main-content">
      <section className="bg-cream border-b border-border py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-widest text-forest block mb-2">
            Our Initiatives
          </span>
          <h1 className="font-heading text-3xl sm:text-5xl font-extrabold text-text-primary max-w-3xl">
            Programs Designed for Lasting Grassroots Impact
          </h1>
          <p className="mt-4 text-base sm:text-lg text-text-secondary max-w-3xl">
            From free primary education and smart classrooms to menstrual health, nutrition, and
            climate action—explore how Nttrust serves communities every day.
          </p>
        </div>
      </section>

      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-14">
          {PROGRAMS.map((prog, index) => (
            <div
              key={prog.id}
              id={prog.id}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-3xl bg-cream p-6 sm:p-8 border border-border scroll-mt-24"
            >
              <div className={`lg:col-span-5 ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                <img
                  src={prog.image}
                  alt={prog.title}
                  className="w-full aspect-[4/3] object-cover rounded-2xl border border-border shadow-sm"
                />
              </div>

              <div className={`lg:col-span-7 space-y-4 ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                <div className="flex flex-wrap items-center gap-3">
                  <span className="rounded-full bg-soft-green border border-muted-green px-3 py-1 text-xs font-bold uppercase tracking-wider text-forest-dark">
                    {prog.tag}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-terracotta">
                    <MapPin className="h-3.5 w-3.5" /> {prog.location}
                  </span>
                </div>

                <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-text-primary">
                  {prog.title}
                </h2>
                <p className="text-text-secondary leading-relaxed">{prog.description}</p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                  {prog.highlights.map((h) => (
                    <div
                      key={h}
                      className="flex items-start gap-2 rounded-xl bg-white p-3 border border-border text-xs sm:text-sm text-text-primary"
                    >
                      <CheckCircle2 className="h-4 w-4 text-forest shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-2 flex flex-wrap gap-3">
                  <Link
                    to={`/services/${prog.id}`}
                    className="inline-flex items-center gap-2 rounded-xl bg-forest px-5 py-2.5 text-sm font-bold text-white hover:bg-forest-dark transition-colors"
                  >
                    View Full Service Page <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    to="/donate"
                    className="inline-flex items-center gap-2 rounded-xl border border-border bg-white px-5 py-2.5 text-sm font-bold text-text-primary hover:bg-cream-dark transition-colors"
                  >
                    Donate
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
