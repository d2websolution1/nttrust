import { Link } from 'react-router-dom';
import { Users, ArrowRight } from 'lucide-react';
import { TEAM_MEMBERS, COLLEGE_PARTNERS } from '../data/nttrustData';

export default function TeamPage() {
  return (
    <main id="main-content">
      <section className="bg-cream border-b border-border py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-widest text-forest block mb-2">
            The People Behind Nttrust
          </span>
          <h1 className="font-heading text-3xl sm:text-5xl font-extrabold text-text-primary max-w-3xl">
            Driven by Dedicated Trustees, Educators &amp; Youth Volunteers
          </h1>
          <p className="mt-4 text-base sm:text-lg text-text-secondary max-w-2xl">
            Our strength lies in our grassroots community—teachers, healthcare volunteers,
            women leaders, and university interns working side-by-side.
          </p>
        </div>
      </section>

      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {TEAM_MEMBERS.map((member) => (
              <div
                key={member.name}
                className="rounded-2xl bg-cream p-7 border border-border hover:shadow-md transition-shadow"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-soft-green text-forest mb-4">
                  <Users className="h-6 w-6" />
                </div>
                <span className="text-xs font-bold uppercase tracking-wider text-terracotta">
                  {member.role}
                </span>
                <h2 className="font-heading text-xl font-bold text-text-primary mt-1">
                  {member.name}
                </h2>
                <p className="text-sm text-text-secondary mt-2 leading-relaxed">{member.bio}</p>
              </div>
            ))}
          </div>

          {/* Volunteer Leadership Culture */}
          <div className="mt-14 pt-12 border-t border-border">
            <div className="max-w-2xl mb-8">
              <span className="text-xs font-bold uppercase tracking-widest text-forest block mb-2">
                Our Work Culture
              </span>
              <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-text-primary">
                How Volunteers Grow Into Community Leaders
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
              {[
                {
                  title: 'Field Ownership',
                  desc: 'Every volunteer and intern takes direct ownership of classroom mentoring, camp logistics, or awareness drives.',
                },
                {
                  title: 'Skill Matrix & Mentorship',
                  desc: 'Regular workshops and feedback from senior coordinators help youth build real-world leadership skills.',
                },
                {
                  title: 'Recognition & LOR',
                  desc: 'Dedicated contributors receive performance-based certificates, welcome kits, and Letters of Recommendation.',
                },
              ].map((item) => (
                <div key={item.title} className="rounded-2xl bg-cream p-6 border border-border">
                  <h3 className="font-heading text-lg font-bold text-forest-dark mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-text-secondary leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-12 rounded-3xl bg-soft-green border border-muted-green p-8 flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h2 className="font-heading text-xl sm:text-2xl font-bold text-text-primary">
                Want to Join Our Field Team?
              </h2>
              <p className="text-sm text-text-secondary mt-1">
                We welcome volunteers, members, and interns from {COLLEGE_PARTNERS.join(', ')} and beyond.
              </p>
            </div>
            <Link
              to="/volunteer"
              className="inline-flex items-center gap-2 rounded-xl bg-forest px-6 py-3.5 text-sm font-bold text-white hover:bg-forest-dark transition-colors shrink-0"
            >
              Apply to Join <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
