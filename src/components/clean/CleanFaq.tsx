import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { Language } from '../../types';
import { cleanLandingData } from '../../data/cleanLandingData';

interface CleanFaqProps {
  currentLang: Language;
}

export const CleanFaq: React.FC<CleanFaqProps> = ({ currentLang }) => {
  const t = cleanLandingData[currentLang]?.faq || cleanLandingData.pl.faq;
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-[#0c1324] py-16 md:py-24 border-b border-slate-800/70">
      <div className="max-w-4xl mx-auto px-5 sm:px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
            {t.titleMain} <span className="text-blue-400">{t.titleAccent}</span>
          </h2>
        </div>

        <div className="divide-y divide-slate-800 border-t border-b border-slate-800">
          {t.items.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={idx} className="py-5">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-4 text-left group"
                >
                  <span className="text-base sm:text-[17px] font-bold text-white group-hover:text-sky-300 transition-colors">
                    {item.q}
                  </span>
                  <span className="w-8 h-8 rounded-full bg-slate-900 border border-slate-800 group-hover:border-blue-500/50 text-slate-300 group-hover:text-sky-300 flex items-center justify-center shrink-0 transition-colors">
                    {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </span>
                </button>

                {isOpen && (
                  <p className="mt-3 pr-10 text-sm sm:text-[15px] text-slate-300 leading-relaxed">
                    {item.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
