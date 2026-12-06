import React, { useEffect } from 'react';
import { ContactForm } from './ContactForm';
import { X } from 'lucide-react';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialDetails?: string;
  initialService?: string;
}

export const ContactModal: React.FC<ContactModalProps> = ({
  isOpen,
  onClose,
  initialDetails = '',
  initialService = 'Web Design & Custom Code',
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
      data-accent-focus="indigo"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 bg-[#090B12]/65 backdrop-blur-md flex items-start sm:items-center justify-center p-4 overflow-y-auto"
    >
      <div className="relative w-full max-w-2xl bg-white rounded-3xl p-6 sm:p-8 shadow-2xl shadow-indigo-950/25 ring-1 ring-slate-200/80 text-slate-950 my-8 overflow-hidden">
        {/* Subtle Kexora Brand Top Hairline Gradient */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-indigo-500 via-violet-500 to-cyan-400"
        />

        <button
          type="button"
          aria-label="Close contact dialog"
          onClick={onClose}
          className="absolute top-5 right-5 z-10 p-2 text-slate-500 hover:text-indigo-700 rounded-full bg-white/80 hover:bg-indigo-50 border border-slate-200/80 hover:border-indigo-200 transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <ContactForm
          initialService={initialService}
          initialDetails={initialDetails}
          variant="compact"
          onSuccessClose={onClose}
        />
      </div>
    </div>
  );
};
