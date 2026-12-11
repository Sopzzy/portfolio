import { useState, useEffect } from 'react';
import { HugeiconsIcon } from '@hugeicons/react';
import {
  Cancel01Icon,
  CheckmarkCircle01Icon,
  Copy01Icon,
  ArrowRight01Icon,
} from '@hugeicons/core-free-icons';
import { profileData } from '../profileData';

export default function ContactModal({ isOpen, onClose }) {
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    service: 'Frontend Development',
    budget: '$1k - $2.5k',
    timeline: 'Within 1-2 Months',
    message: '',
  });

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = `Project inquiry: ${formData.service} — ${formData.name}`;
    const body = [
      `Name: ${formData.name}`,
      `Email: ${formData.email}`,
      `Service: ${formData.service}`,
      `Budget: ${formData.budget}`,
      `Timeline: ${formData.timeline}`,
      '',
      formData.message,
    ].join('\n');
    window.location.href = `mailto:${profileData.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      onClose();
    }, 6000);
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(profileData.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const services = [
    'Frontend Development',
    'UI/UX Design & Prototyping',
    'Full Web Application (React)',
    'Design System & Components',
  ];

  const budgets = ['$300 - $1k', '$1k - $2.5k', '$2.5k+'];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-hidden">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#141414]/75 backdrop-blur-md animate-modal-backdrop"
        onClick={onClose}
      />

      {/* Modal Container */}
      <div className="relative w-full max-w-2xl bg-[#E5E3DC] text-[#141414] rounded-2xl sm:rounded-3xl p-5 sm:p-8 md:p-10 z-10 my-auto shadow-2xl border border-white/40 animate-modal-pop max-h-[92vh] overflow-y-auto modal-scrollbar">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 sm:top-5 right-4 sm:right-5 w-9 h-9 rounded-full bg-[#141414] text-white flex items-center justify-center hover:bg-[#333333] hover:rotate-90 hover:scale-110 active:scale-90 transition-all duration-300 cursor-pointer shadow z-20"
          aria-label="Close modal"
        >
          <HugeiconsIcon icon={Cancel01Icon} size={16} />
        </button>

        {!submitted ? (
          <>
            <div className="mb-5 sm:mb-6 pr-10">
              <span className="text-xs font-bold uppercase tracking-widest text-[#141414] block mb-1">
                LET'S TALK
              </span>
              <h2 className="font-bold text-2xl sm:text-3xl md:text-4xl uppercase tracking-tight text-[#141414]">
                START A PROJECT
              </h2>
              <p className="text-xs sm:text-sm text-[#5A5954] mt-1">
                Have an ambitious web application, frontend build, or UI/UX project in mind? Let's discuss scope, timeline, and availability.
              </p>
            </div>

            {/* Direct Email Card */}
            <div className="flex items-center justify-between p-3.5 sm:p-4 rounded-2xl bg-[#DCD9D0] border border-[#141414]/10 mb-5 sm:mb-6">
              <div className="truncate pr-2">
                <span className="text-[10px] sm:text-[11px] uppercase tracking-widest text-[#7A7870] font-bold block">
                  Direct Inquiries
                </span>
                <span className="font-bold text-sm sm:text-base md:text-lg text-[#141414] truncate block">
                  {profileData.email}
                </span>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full bg-[#141414] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#333333] transition-all cursor-pointer shrink-0 flex items-center gap-1.5 active:scale-95"
              >
                <HugeiconsIcon icon={Copy01Icon} size={13} />
                <span>{copied ? 'Copied ✓' : 'Copy'}</span>
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#141414] mb-1.5">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Alex Chen"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-[#F0EEE8] border border-[#141414]/15 focus:outline-none focus:border-[#141414] text-sm text-[#141414]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#141414] mb-1.5">
                    Your Email
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="alex@company.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-[#F0EEE8] border border-[#141414]/15 focus:outline-none focus:border-[#141414] text-sm text-[#141414]"
                  />
                </div>
              </div>

              {/* Service Chips */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#141414] mb-2">
                  Service Needed
                </label>
                <div className="flex flex-wrap gap-2">
                  {services.map((svc) => (
                    <button
                      type="button"
                      key={svc}
                      onClick={() => setFormData({ ...formData, service: svc })}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                        formData.service === svc
                          ? 'bg-[#141414] text-white shadow-sm'
                          : 'bg-[#DCD9D0] text-[#4A4944] hover:bg-[#D0CDC4]'
                      }`}
                    >
                      {svc}
                    </button>
                  ))}
                </div>
              </div>

              {/* Budget Chips */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#141414] mb-2">
                  Estimated Budget
                </label>
                <div className="flex flex-wrap gap-2">
                  {budgets.map((b) => (
                    <button
                      type="button"
                      key={b}
                      onClick={() => setFormData({ ...formData, budget: b })}
                      className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                        formData.budget === b
                          ? 'bg-[#141414] text-white shadow-sm'
                          : 'bg-[#DCD9D0] text-[#4A4944] hover:bg-[#D0CDC4]'
                      }`}
                    >
                      {b}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#141414] mb-1.5">
                  Project Details
                </label>
                <textarea
                  rows="3"
                  required
                  placeholder="Tell me a bit about your goals, current bottlenecks, and target timeline..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-[#F0EEE8] border border-[#141414]/15 focus:outline-none focus:border-[#141414] text-sm text-[#141414] resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 rounded-full bg-[#141414] text-white text-xs font-bold uppercase tracking-widest hover:bg-[#2A2A2A] transition-all cursor-pointer shadow-lg mt-2 flex items-center justify-center gap-2"
              >
                <span>Send Inquiry</span>
                <HugeiconsIcon icon={ArrowRight01Icon} size={15} />
              </button>
            </form>
          </>
        ) : (
          <div className="py-12 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-500 text-white flex items-center justify-center mx-auto shadow-md">
              <HugeiconsIcon icon={CheckmarkCircle01Icon} size={32} />
            </div>
            <h3 className="font-bold text-2xl sm:text-3xl uppercase text-[#141414]">
              Almost There!
            </h3>
            <p className="text-sm text-[#5A5954] max-w-sm mx-auto">
              Your email app should now be open with your inquiry pre-filled. Just hit send. If nothing opened, email {profileData.email} directly.
            </p>
          </div>
        )}

      </div>
    </div>
  );
}
