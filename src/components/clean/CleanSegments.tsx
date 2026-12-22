import React from 'react';
import { BookeiLanguage, cleanLandingData } from '../../data/cleanLandingData';
import { getAlanSMBookingUrls } from '../AlanSMBookingDetailView';

interface CleanSegmentsProps {
  currentLang: BookeiLanguage;
}

export const CleanSegments: React.FC<CleanSegmentsProps> = ({ currentLang }) => {
  const t = cleanLandingData[currentLang]?.segments || cleanLandingData.pl.segments;
  const { trialUrl } = getAlanSMBookingUrls(currentLang === 'no' ? 'en' : currentLang);

  return (
    <section id="segments" className="bg-[#0c1324] py-16 md:py-24 border-b border-slate-800/70">
      <div className="max-w-6xl mx-auto px-5 sm:px-6">
        {/* Centered Header (Gendo-inspired editorial segment showcase) */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-sky-400 mb-3">
            <span className="w-2 h-2 rounded-full bg-blue-500" />
            <span>{t.eyebrow}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-[42px] font-extrabold tracking-tight leading-[1.1] text-white">
            {t.titleMain}{' '}
            <span className="text-blue-400">{t.titleAccent}</span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-slate-300 leading-relaxed">
            {t.subtitle}
          </p>
        </div>

        {/* 3x2 Photographic Dark-Navy Segment Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {t.items.map((seg) => (
            <a
              key={seg.id}
              href={trialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-[#111a2e] rounded-3xl border border-slate-800 hover:border-blue-500/50 overflow-hidden flex flex-col justify-between transition-all hover:shadow-xl hover:shadow-blue-950/50"
            >
              <div>
                <div className="relative h-44 overflow-hidden bg-slate-900">
                  <img
                    src={seg.image}
                    alt={seg.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111a2e] via-[#111a2e]/20 to-transparent" />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#090d16]/85 backdrop-blur-md border border-slate-700/80 text-sky-300 text-[10px] font-bold">
                    {seg.tag}
                  </span>
                </div>

                <div className="p-6 pt-4">
                  <h3 className="text-lg font-extrabold text-white group-hover:text-sky-300 transition-colors">
                    {seg.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-[13.5px] text-slate-300 leading-relaxed">
                    {seg.desc}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-5 text-xs font-bold text-blue-400 group-hover:text-sky-300 transition-colors">
                {t.cardCta}
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};
