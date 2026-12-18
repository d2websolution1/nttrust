import { Link } from 'react-router-dom';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import AnimatedCounter from '../components/AnimatedCounter';
import { IMPACT_STATS, COLLEGE_PARTNERS } from '../data/nttrustData';

const IMPACT_MILESTONES = [
  {
    sector: 'Education & Digital Literacy',
    items: [
      '200 smart digital classrooms established',
      '5,000+ students supported with full academic funding',
      '1,200+ educators certified in modern methods',
      '85% success rate in evening & night school programs',
    ],
  },
  {
    sector: 'Women Empowerment & Health',
    items: [
      '1,00,000+ sanitary pads distributed across communities',
      '100+ menstrual health awareness camps annually',
      '350+ domestic support cases resolved',
      'E-commerce platform for women entrepreneurs',
    ],
  },
  {
    sector: 'Environment & Climate Action',
    items: [
      '25 metric tons of waste recycled monthly',
      '120 schools powered by clean solar energy',
      '500+ rainwater harvesting systems installed',
      '1M+ students engaged through climate curriculum',
    ],
  },
];

export default function ImpactPage() {
  return (
    <main id="main-content">
      <section className="bg-[#0B1E15] text-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-mustard block mb-2">
            Measurable Change Since 2020
          </span>
          <h1 className="font-heading text-3xl sm:text-5xl font-extrabold">
            Our Grassroots Impact in Numbers
          </h1>
          <div className="mt-12 grid grid-cols-2 gap-8 lg:grid-cols-4">
            {IMPACT_STATS.map((s) => (
              <div key={s.label} className="rounded-2xl bg-[#112A1E] border border-white/10 p-5 sm:p-6">
                <p className="font-heading text-3xl sm:text-4xl font-extrabold text-mustard-light">
                  <AnimatedCounter target={s.value} suffix={s.suffix} />
                </p>
                <p className="font-heading text-sm sm:text-base font-bold mt-2">{s.label}</p>
                <p className="text-xs text-white/65 mt-1">{s.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-cream py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-7 md:grid-cols-3">
            {IMPACT_MILESTONES.map((block) => (
              <div
                key={block.sector}
                className="rounded-2xl bg-white p-7 border border-border shadow-xs"
              >
                <h2 className="font-heading text-xl font-bold text-text-primary mb-4">
                  {block.sector}
                </h2>
                <ul className="space-y-3 text-sm text-text-secondary">
                  {block.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2 className="h-4 w-4 text-forest shrink-0 mt-1" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-14 rounded-3xl bg-soft-green border border-muted-green p-8 text-center">
            <h2 className="font-heading text-xl sm:text-2xl font-bold text-text-primary">
              University &amp; Youth Partnerships
            </h2>
            <p className="text-sm text-text-secondary mt-2 max-w-2xl mx-auto">
              Students from leading NCR institutions collaborate with Nttrust for internships,
              field drives, and social impact fellowships.
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              {COLLEGE_PARTNERS.map((c) => (
                <span
                  key={c}
                  className="rounded-xl bg-white border border-muted-green px-4 py-2 text-xs sm:text-sm font-bold text-text-primary"
                >
                  {c}
                </span>
              ))}
            </div>
            <div className="mt-7">
              <Link
                to="/volunteer"
                className="inline-flex items-center gap-2 rounded-xl bg-forest px-6 py-3 text-sm font-bold text-white hover:bg-forest-dark transition-colors"
              >
                Join Our Youth Network <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
