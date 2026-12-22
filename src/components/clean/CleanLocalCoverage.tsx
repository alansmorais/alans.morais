import React from 'react';
import { MapPin } from 'lucide-react';
import { CitySeoConfig } from '../../data/citySeoData';

interface CleanLocalCoverageProps {
  city: CitySeoConfig;
}

export const CleanLocalCoverage: React.FC<CleanLocalCoverageProps> = ({ city }) => {
  const { localSection } = city;

  return (
    <section className="py-16 md:py-20 bg-[#0b1120] border-t border-b border-slate-800/80">
      <div className="max-w-6xl mx-auto px-5 sm:px-6">
        <div className="rounded-[28px] bg-[#0e172c] border border-blue-500/25 p-7 sm:p-10 shadow-xl shadow-blue-950/40">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/15 border border-blue-400/30 text-sky-300 text-xs font-bold uppercase tracking-wider mb-4">
            <MapPin className="w-3.5 h-3.5" />
            <span>{localSection.badge}</span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white max-w-3xl">
            {localSection.title}
          </h2>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed mt-3 max-w-3xl">
            {localSection.subtitle}
          </p>

          <div className="mt-7">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
              {localSection.areasTitle}
            </p>
            <div className="flex flex-wrap gap-2">
              {localSection.areas.map((area) => (
                <span
                  key={area}
                  className="px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-slate-700/80 text-slate-200 text-xs sm:text-sm font-medium"
                >
                  {area}
                </span>
              ))}
            </div>
          </div>

          <p className="mt-6 pt-5 border-t border-slate-800/90 text-xs text-slate-400 flex items-center gap-2">
            <MapPin className="w-3.5 h-3.5 text-blue-400 shrink-0" />
            <span>{localSection.addressNote}</span>
          </p>
        </div>
      </div>
    </section>
  );
};
