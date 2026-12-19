import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, ShieldCheck, ArrowUpRight } from 'lucide-react';
import { ORG_INFO } from '../data/nttrustData';

export default function Footer() {
  return (
    <footer className="bg-[#06120C] text-white border-t border-[#112A1E]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <Link
              to="/"
              className="inline-flex items-center rounded-xl bg-white px-3.5 py-2 shadow-sm transition-transform duration-300 hover:scale-[1.02]"
            >
              <img
                src="/images/nttrust-logo.png"
                alt={`${ORG_INFO.name} — Together for a Better Tomorrow`}
                className="h-10 w-auto object-contain"
              />
            </Link>
            <p className="text-sm text-white/75 leading-relaxed max-w-sm">
              {ORG_INFO.aboutSummary}
            </p>
            <div className="inline-flex items-center gap-2 rounded-full bg-[#0D2117] border border-[#1E3F2D] px-3.5 py-1.5 text-xs font-semibold text-mustard-light">
              <ShieldCheck className="h-4 w-4 text-navy-light" />
              12A & 80G Tax Exempt • CSR-1 Compliant
            </div>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-widest text-mustard mb-4">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm text-white/75">
              <li><Link to="/" className="hover:text-white transition-colors">Home</Link></li>
              <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="/impact" className="hover:text-white transition-colors">Our Impact</Link></li>
              <li><Link to="/team" className="hover:text-white transition-colors">Our Team</Link></li>
              <li><Link to="/volunteer" className="hover:text-white transition-colors">Join / Volunteer</Link></li>
              <li><Link to="/donate" className="hover:text-white transition-colors">Donate</Link></li>
            </ul>
          </div>

          {/* Initiatives Column */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-widest text-mustard mb-4">
              Services &amp; Initiatives
            </h3>
            <ul className="space-y-2.5 text-sm text-white/75">
              <li><Link to="/services/education" className="hover:text-white transition-colors">Free Schooling &amp; Smart Classrooms</Link></li>
              <li><Link to="/services/women-empowerment" className="hover:text-white transition-colors">Menstrual Health &amp; Women Skills</Link></li>
              <li><Link to="/services/healthcare" className="hover:text-white transition-colors">Community Health Camps</Link></li>
              <li><Link to="/services/food-security" className="hover:text-white transition-colors">Food Security &amp; Nutrition</Link></li>
              <li><Link to="/services/green-warriors" className="hover:text-white transition-colors">Green Warriors &amp; Solar Schools</Link></li>
              <li><Link to="/services/community-welfare" className="hover:text-white transition-colors">Goods &amp; Animal Welfare</Link></li>
            </ul>
          </div>

          {/* Official Connect Column */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-widest text-mustard mb-4">
              Official Connect
            </h3>
            <ul className="space-y-3 text-sm text-white/80">
              <li className="flex items-start gap-2.5">
                <Phone className="h-4 w-4 text-mustard shrink-0 mt-1" />
                <div>
                  <a href="tel:+917669990505" className="block hover:text-white transition-colors">
                    {ORG_INFO.phonePrimary}
                  </a>
                  <a href="tel:+917669990507" className="block text-xs text-white/60 hover:text-white transition-colors">
                    {ORG_INFO.phoneAlternate}
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-mustard shrink-0" />
                <a href={`mailto:${ORG_INFO.email}`} className="hover:text-white transition-colors">
                  {ORG_INFO.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-mustard shrink-0 mt-1" />
                <span>{ORG_INFO.location}</span>
              </li>
            </ul>
            <Link
              to="/contact"
              className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-mustard-light hover:text-white transition-colors"
            >
              Get in Touch <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-[#112A1E] bg-[#040D09]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/60">
          <p>© {new Date().getFullYear()} {ORG_INFO.name} ({ORG_INFO.legalName}). All rights reserved.</p>
          <div className="flex items-center gap-4">
            <Link to="/about#certifications" className="hover:text-white transition-colors">
              Compliance & 80G
            </Link>
            <span>•</span>
            <Link to="/donate" className="hover:text-white transition-colors">
              Support Our Mission
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
