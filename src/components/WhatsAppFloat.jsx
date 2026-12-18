import { useState, useEffect } from 'react';
import { MessageCircle, ArrowUp } from 'lucide-react';
import { ORG_INFO } from '../data/nttrustData';

export default function WhatsAppFloat() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 400);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">
      {showTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Scroll to top"
          className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-text-primary border border-border shadow-md hover:bg-cream-dark hover:-translate-y-0.5 transition-all duration-200 animate-fadeIn"
        >
          <ArrowUp className="h-5 w-5" />
        </button>
      )}

      <a
        href={`https://wa.me/${ORG_INFO.whatsappNumber}?text=Hello%20Nttrust%2C%20I%20would%20like%20to%20know%20more%20about%20supporting%20your%20initiatives.`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Nttrust on WhatsApp"
        className="group flex items-center gap-2.5 rounded-full bg-[#25D366] px-4 py-3 text-white shadow-lg transition-all duration-300 hover:bg-[#20ba5a] hover:scale-105"
      >
        <MessageCircle className="h-5 w-5 fill-current" />
        <span className="hidden sm:inline text-sm font-bold tracking-tight">
          WhatsApp Us
        </span>
      </a>
    </div>
  );
}
