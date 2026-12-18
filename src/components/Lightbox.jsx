import { useEffect } from 'react';
import { X } from 'lucide-react';

export default function Lightbox({ item, onClose }) {
  useEffect(() => {
    if (!item) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-fadeIn"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
    >
      <div
        className="relative max-w-4xl w-full rounded-2xl bg-[#071a3f] border border-white/15 overflow-hidden shadow-2xl animate-modalPopIn"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close image preview"
          className="absolute top-3 right-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-black/60 text-white hover:bg-black/80 transition-colors"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="bg-black flex items-center justify-center max-h-[75vh] overflow-hidden">
          <img
            src={item.image}
            alt={item.title}
            className="w-full h-full max-h-[75vh] object-contain"
          />
        </div>

        <div className="p-5 sm:p-6 text-white">
          <span className="inline-block rounded-full bg-navy/30 border border-navy-light/40 px-3 py-0.5 text-xs font-bold uppercase tracking-wider text-mustard-light mb-2">
            {item.category}
          </span>
          <h3 className="font-heading text-lg sm:text-xl font-bold">{item.title}</h3>
          <p className="text-sm text-white/75 mt-1">{item.caption}</p>
        </div>
      </div>
    </div>
  );
}
