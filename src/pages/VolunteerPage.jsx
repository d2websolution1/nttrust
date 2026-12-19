import { useState } from 'react';
import { CheckCircle2, Users, Sparkles } from 'lucide-react';
import { JOIN_TRACKS, COLLEGE_PARTNERS } from '../data/nttrustData';

export default function VolunteerPage() {
  const [selectedTrack, setSelectedTrack] = useState('volunteer');
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    university: '',
    message: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <main id="main-content">
      <section className="bg-cream border-b border-border py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-widest text-forest block mb-2">
            Join the Movement
          </span>
          <h1 className="font-heading text-3xl sm:text-5xl font-extrabold text-text-primary max-w-3xl">
            Volunteer, Become a Member, or Intern With Nttrust
          </h1>
          <p className="mt-4 text-base sm:text-lg text-text-secondary max-w-2xl">
            Contribute directly to meaningful community initiatives, build leadership skills, and
            receive official certification &amp; welcome kits.
          </p>
        </div>
      </section>

      {/* Track Cards */}
      <section className="bg-white py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3 mb-14">
            {JOIN_TRACKS.map((track) => {
              const active = selectedTrack === track.id;
              return (
                <div
                  key={track.id}
                  onClick={() => setSelectedTrack(track.id)}
                  className={`cursor-pointer rounded-2xl p-6 border transition-all duration-200 ${
                    active
                      ? 'bg-soft-green border-forest shadow-md -translate-y-1'
                      : 'bg-cream border-border hover:border-muted-green'
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="rounded-full bg-white px-3 py-1 text-xs font-bold uppercase tracking-wider text-forest-dark border border-muted-green">
                      {track.title}
                    </span>
                    <Users className="h-5 w-5 text-forest" />
                  </div>
                  <p className="text-sm font-semibold text-text-primary mb-4">{track.subtitle}</p>
                  <ul className="space-y-2 text-xs sm:text-sm text-text-secondary mb-5">
                    {track.benefits.map((b) => (
                      <li key={b} className="flex items-start gap-2">
                        <CheckCircle2 className="h-4 w-4 text-forest shrink-0 mt-0.5" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                  <span
                    className={`inline-block w-full text-center rounded-xl py-2.5 text-sm font-bold transition-colors ${
                      active
                        ? 'bg-forest text-white'
                        : 'bg-white text-text-primary border border-border'
                    }`}
                  >
                    {track.cta}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Registration Form */}
          <div className="mx-auto max-w-3xl rounded-3xl bg-cream p-7 sm:p-10 border border-border shadow-sm">
            {submitted ? (
              <div className="text-center py-8 space-y-4 animate-fadeIn">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-soft-green text-forest">
                  <Sparkles className="h-7 w-7" />
                </div>
                <h2 className="font-heading text-2xl font-bold text-text-primary">
                  Thank You for Registering!
                </h2>
                <p className="text-sm text-text-secondary max-w-md mx-auto">
                  We have received your application for{' '}
                  <strong className="capitalize">{selectedTrack}</strong>. Our coordinator will
                  reach out to you on <strong>{form.phone || form.email}</strong> shortly.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setForm({ name: '', email: '', phone: '', university: '', message: '' });
                  }}
                  className="rounded-xl bg-forest px-5 py-2.5 text-sm font-bold text-white hover:bg-forest-dark transition-colors"
                >
                  Submit Another Application
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <h2 className="font-heading text-2xl font-bold text-text-primary">
                    Complete Your <span className="capitalize text-forest">{selectedTrack}</span>{' '}
                    Registration
                  </h2>
                  <p className="text-xs text-text-secondary mt-1">
                    Active partner campuses: {COLLEGE_PARTNERS.join(' • ')}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-text-secondary mb-1.5">
                      Full Name *
                    </label>
                    <input
                      required
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Your full name"
                      className="w-full rounded-xl border border-border bg-white px-4 py-2.5 text-sm text-text-primary focus:border-forest focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-text-secondary mb-1.5">
                      Phone Number *
                    </label>
                    <input
                      required
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+91 XXXXX XXXXX"
                      className="w-full rounded-xl border border-border bg-white px-4 py-2.5 text-sm text-text-primary focus:border-forest focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-text-secondary mb-1.5">
                      Email Address *
                    </label>
                    <input
                      required
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="you@example.com"
                      className="w-full rounded-xl border border-border bg-white px-4 py-2.5 text-sm text-text-primary focus:border-forest focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-text-secondary mb-1.5">
                      University / Organization
                    </label>
                    <input
                      type="text"
                      value={form.university}
                      onChange={(e) => setForm({ ...form, university: e.target.value })}
                      placeholder="e.g. Amity University"
                      className="w-full rounded-xl border border-border bg-white px-4 py-2.5 text-sm text-text-primary focus:border-forest focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-text-secondary mb-1.5">
                    Area of Interest &amp; Availability
                  </label>
                  <textarea
                    rows={3}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Teaching children, menstrual health camps, plantation drives, food distribution..."
                    className="w-full rounded-xl border border-border bg-white px-4 py-2.5 text-sm text-text-primary focus:border-forest focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full sm:w-auto rounded-xl bg-forest px-7 py-3.5 text-sm font-bold text-white hover:bg-forest-dark transition-colors"
                >
                  Submit Registration
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Why Volunteer With Nttrust */}
      <section className="bg-cream py-14 sm:py-18 border-t border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-forest block mb-2">
              Member &amp; Intern Benefits
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-text-primary">
              Why Volunteer With Nttrust?
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { title: 'Build Leadership Skills', desc: 'Take responsibility and lead real grassroots social projects.' },
              { title: 'Learn & Grow', desc: 'Develop practical communication and teamwork skills on the ground.' },
              { title: 'Official Certification', desc: 'Receive verified certificates and Letters of Recommendation.' },
              { title: 'Nttrust Welcome Kit', desc: 'Eligible registered participants receive our official volunteer kit.' },
            ].map((b) => (
              <div key={b.title} className="rounded-2xl bg-white p-6 border border-border">
                <h3 className="font-heading text-base font-bold text-forest-dark mb-2">{b.title}</h3>
                <p className="text-sm text-text-secondary leading-relaxed">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Field Drive Schedule */}
      <section className="bg-soft-green border-t border-muted-green py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-2xl bg-white p-6 border border-muted-green">
            <span className="text-xs font-bold uppercase tracking-wider text-forest">
              Weekday Programs (Mon – Fri)
            </span>
            <h3 className="font-heading text-xl font-bold text-text-primary mt-1 mb-2">
              Learning Centers &amp; Vocational Hubs
            </h3>
            <p className="text-sm text-text-secondary">
              Teach foundational literacy, digital skills, or assist in women’s tailoring workshops
              across our Ghaziabad &amp; NCR hubs.
            </p>
          </div>
          <div className="rounded-2xl bg-white p-6 border border-muted-green">
            <span className="text-xs font-bold uppercase tracking-wider text-terracotta">
              Weekend Drives (Sat – Sun)
            </span>
            <h3 className="font-heading text-xl font-bold text-text-primary mt-1 mb-2">
              Food Security, Health Camps &amp; Green Warriors
            </h3>
            <p className="text-sm text-text-secondary">
              Join our weekend teams for nutritious meal distribution, menstrual health awareness
              camps, and sapling plantation drives.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
