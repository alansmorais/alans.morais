import React, { useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { Language } from '../../types';
import { cleanLandingData } from '../../data/cleanLandingData';

interface CleanPortfolioProps {
  currentLang: Language;
}

export const CleanPortfolio: React.FC<CleanPortfolioProps> = ({ currentLang }) => {
  const t = cleanLandingData[currentLang]?.portfolio || cleanLandingData.pl.portfolio;
  const [activeCategory, setActiveCategory] = useState<'all' | 'booking' | 'beauty' | 'web'>('all');

  const filtered =
    activeCategory === 'all'
      ? t.projects
      : t.projects.filter((p) => p.category === activeCategory);

  return (
    <section id="portfolio" className="bg-[#090d16] py-16 md:py-24 border-b border-slate-800/70">
      <div className="max-w-6xl mx-auto px-5 sm:px-6">
        {/* Centered Header */}
        <div className="text-center max-w-2xl mx-auto mb-9">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-sky-400 mb-3">
            <span className="w-2 h-2 rounded-full bg-blue-500" />
            <span>{t.eyebrow}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-[40px] font-extrabold tracking-tight leading-[1.1] text-white">
            {t.titleMain}{' '}
            <span className="text-blue-400">{t.titleAccent}</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
            {t.subtitle}
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {t.filters.map((f) => {
            const isSelected = activeCategory === f.id;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => setActiveCategory(f.id)}
                className={`px-4 py-2 rounded-full text-xs font-semibold transition-all ${
                  isSelected
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20'
                    : 'bg-[#111a2e] text-slate-300 border border-slate-800 hover:border-blue-500/40 hover:text-white'
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>

        {/* Clean Dark-Navy Portfolio Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((project) => (
            <a
              key={project.name}
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-[#111a2e] rounded-3xl border border-slate-800 hover:border-blue-500/50 p-6 flex flex-col justify-between transition-all hover:shadow-xl hover:shadow-blue-950/40"
            >
              <div>
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-16 h-16 rounded-2xl overflow-hidden border border-slate-700 bg-slate-900 shrink-0 shadow-sm">
                    <img
                      src={project.image}
                      alt={project.name}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="min-w-0">
                    <span className="inline-block px-2.5 py-0.5 rounded-full bg-blue-500/15 border border-blue-400/25 text-sky-300 text-[10px] font-bold mb-1">
                      {project.categoryLabel}
                    </span>
                    <h3 className="font-extrabold text-base text-white truncate">
                      {project.name}
                    </h3>
                    <p className="text-xs text-slate-400 truncate">{project.role}</p>
                  </div>
                </div>

                <p className="text-xs sm:text-[13px] text-slate-300 leading-relaxed">
                  {project.desc}
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-slate-800 flex items-center justify-between text-xs font-bold text-blue-400 group-hover:text-sky-300">
                <span>{t.visitLabel}</span>
                <ExternalLink className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};
