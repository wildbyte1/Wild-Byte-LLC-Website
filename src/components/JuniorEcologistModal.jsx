import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import assets from '../assets/assets';

const cohorts = [
  {
    age: 'Ages 3–6',
    when: 'Saturdays, 9–11 AM',
    dates: 'Jan 9 – Feb 20, 2027',
    price: '$195 · Siblings $100',
    extra: 'Drop-ins $35 / session',
  },
  {
    age: 'Ages 7–12',
    when: 'Mondays, 4–5:30 PM',
    dates: 'Jan 11 – Feb 22, 2027',
    price: '$200 · Siblings $150',
    extra: null,
  },
];

const JuniorEcologistModal = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const hasSeenModal = sessionStorage.getItem('juniorEcologistModalSeen');
    if (!hasSeenModal) {
      const timer = setTimeout(() => {
        setIsOpen(true);
      }, 1500);

      return () => clearTimeout(timer);
    }
  }, []);

  const handleClose = () => {
    sessionStorage.setItem('juniorEcologistModalSeen', 'true');
    setIsOpen(false);
  };

  const handleNavigate = () => {
    handleClose();
    navigate('/programs');
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in"
      onClick={handleClose}
      aria-modal="true"
      role="dialog"
      aria-labelledby="je-modal-title"
    >
      <div
        className="relative w-full max-w-lg max-h-[92vh] overflow-y-auto bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-3xl p-6 sm:p-8 shadow-2xl transition-all"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 z-10 text-stone-400 hover:text-stone-700 dark:hover:text-stone-200 bg-stone-100 dark:bg-stone-800 rounded-full w-8 h-8 flex items-center justify-center transition-colors cursor-pointer border-none"
          aria-label="Close dialog"
        >
          ✕
        </button>

        {/* Junior Ecologist logo */}
        <div className="flex justify-center mb-4">
          <img
            src="/gallery/juniorecologist-logo.jpg"
            alt="Junior Ecologist Program logo"
            className="h-28 sm:h-32 w-auto max-w-full object-contain rounded-2xl"
            width={128}
            height={128}
          />
        </div>

        <div className="text-center">
          <span className="inline-block px-3 py-1 rounded-full text-[11px] font-black uppercase tracking-wider bg-primary/10 text-secondary dark:bg-primary/20 dark:text-primary mb-3">
            🌱 Winter 2027 Registration Open
          </span>

          <h3
            id="je-modal-title"
            className="text-2xl font-black text-stone-900 dark:text-stone-100 tracking-tight"
          >
            Junior Ecologist Workshop Series
          </h3>

          <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-300 mt-2 leading-relaxed">
            Join us at Root 66 Community Garden for a 7-week, hands-on outdoor nature connection & adventure featuring plant ecology, soil microscopy, animal care, and digital storytelling!
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 my-5 text-xs">
          {cohorts.map((c) => (
            <div
              key={c.age}
              className="p-3 bg-stone-50 dark:bg-stone-950 rounded-xl border border-stone-200/70 dark:border-stone-800"
            >
              <span className="text-[10px] font-black uppercase tracking-wider text-secondary dark:text-primary block">
                {c.age}
              </span>
              <span className="font-bold text-stone-900 dark:text-stone-100 block mt-0.5">
                {c.when}
              </span>
              <span className="text-stone-500 dark:text-stone-400 text-[11px] block">
                {c.dates}
              </span>
              <span className="text-stone-700 dark:text-stone-300 text-[11px] font-semibold block mt-1">
                {c.price}
              </span>
              {c.extra && (
                <span className="text-stone-500 dark:text-stone-400 text-[11px] block">
                  {c.extra}
                </span>
              )}
            </div>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <button
            onClick={handleNavigate}
            className="flex-1 inline-flex items-center justify-center gap-2 bg-secondary hover:bg-tertiary dark:bg-primary dark:text-tertiary dark:hover:bg-light text-white font-extrabold text-xs uppercase tracking-wider py-3.5 px-6 rounded-xl transition-all shadow-md active:scale-95 cursor-pointer border-none"
          >
            Explore Program & Register
            <img src={assets.arrow_icon} alt="" width={12} className="invert dark:invert-0" />
          </button>

          <button
            onClick={handleClose}
            className="sm:w-auto px-4 py-3 text-xs font-bold text-stone-500 dark:text-stone-400 hover:text-stone-800 dark:hover:text-stone-200 transition-colors bg-transparent border-none cursor-pointer"
          >
            Maybe Later
          </button>
        </div>
      </div>
    </div>
  );
};

export default JuniorEcologistModal;