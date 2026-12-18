import { useState } from 'react';
import { Phone, Mail, MapPin, Send, CheckCircle2 } from 'lucide-react';
import { ORG_INFO } from '../data/nttrustData';

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <main id="main-content">
      <section className="bg-cream border-b border-border py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-widest text-forest block mb-2">
            Contact Us
          </span>
          <h1 className="font-heading text-3xl sm:text-5xl font-extrabold text-text-primary max-w-3xl">
            Let&apos;s Connect &amp; Create Impact Together
          </h1>
          <p className="mt-4 text-base sm:text-lg text-text-secondary max-w-2xl">
            Have questions about donations, 80G receipts, CSR partnerships, or volunteering? Reach
            out to the Nttrust team directly.
          </p>
        </div>
      </section>

      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Contact Details */}
          <div className="lg:col-span-5 space-y-5">
            <a
              href="tel:+917669990505"
              className="flex items-start gap-4 rounded-2xl bg-cream p-5 border border-border hover:border-forest transition-colors"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-soft-green text-forest">
                <Phone className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-text-secondary">
                  Primary &amp; Alternate Phone
                </p>
                <p className="font-heading text-base font-bold text-text-primary mt-0.5">
                  {ORG_INFO.phonePrimary}
                </p>
                <p className="text-sm text-text-secondary">{ORG_INFO.phoneAlternate}</p>
              </div>
            </a>

            <a
              href={`mailto:${ORG_INFO.email}`}
              className="flex items-start gap-4 rounded-2xl bg-cream p-5 border border-border hover:border-forest transition-colors"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-soft-green text-forest">
                <Mail className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-text-secondary">
                  Official Email
                </p>
                <p className="font-heading text-base font-bold text-text-primary mt-0.5">
                  {ORG_INFO.email}
                </p>
              </div>
            </a>

            <div className="flex items-start gap-4 rounded-2xl bg-cream p-5 border border-border">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-soft-green text-forest">
                <MapPin className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-text-secondary">
                  Operational Region
                </p>
                <p className="font-heading text-base font-bold text-text-primary mt-0.5">
                  {ORG_INFO.location}
                </p>
                <p className="text-xs text-text-secondary mt-1">
                  Serving communities across Nandgram, Vasundhara, Ghaziabad &amp; Delhi NCR.
                </p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7 rounded-3xl bg-cream p-7 sm:p-10 border border-border">
            {sent ? (
              <div className="py-10 text-center space-y-3 animate-fadeIn">
                <CheckCircle2 className="h-12 w-12 text-forest mx-auto" />
                <h2 className="font-heading text-2xl font-bold text-text-primary">
                  Message Sent Successfully
                </h2>
                <p className="text-sm text-text-secondary">
                  Thank you for reaching out to Nttrust. Our team will respond within 24 hours.
                </p>
                <button
                  type="button"
                  onClick={() => setSent(false)}
                  className="mt-2 rounded-xl bg-forest px-5 py-2.5 text-sm font-bold text-white hover:bg-forest-dark transition-colors"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h2 className="font-heading text-2xl font-bold text-text-primary mb-2">
                  Send Us a Message
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    required
                    type="text"
                    placeholder="Your Name *"
                    className="w-full rounded-xl border border-border bg-white px-4 py-3 text-sm focus:border-forest focus:outline-none"
                  />
                  <input
                    required
                    type="email"
                    placeholder="Email Address *"
                    className="w-full rounded-xl border border-border bg-white px-4 py-3 text-sm focus:border-forest focus:outline-none"
                  />
                </div>
                <input
                  type="text"
                  placeholder="Subject (e.g. Donation Receipt, CSR, Volunteering)"
                  className="w-full rounded-xl border border-border bg-white px-4 py-3 text-sm focus:border-forest focus:outline-none"
                />
                <textarea
                  required
                  rows={4}
                  placeholder="Write your message here..."
                  className="w-full rounded-xl border border-border bg-white px-4 py-3 text-sm focus:border-forest focus:outline-none"
                />
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-xl bg-forest px-6 py-3.5 text-sm font-bold text-white hover:bg-forest-dark transition-colors"
                >
                  <Send className="h-4 w-4" />
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
