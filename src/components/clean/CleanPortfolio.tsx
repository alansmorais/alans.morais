import React, { useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { Language } from '../../types';
import { cleanLandingData, CleanPortfolioItem } from '../../data/cleanLandingData';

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

  const useMarquee = filtered.length >= 3;

  const renderCard = (project: CleanPortfolioItem, key: string, fixedWidth: boolean) => (
    <a
      key={key}
      href={project.url}
      target="_blank"
      rel="noopener noreferrer"
      className={`group bg-[#111a2e] rounded-3xl border border-slate-800 hover:border-blue-500/60 p-6 flex flex-col justify-between transition-all hover:shadow-xl hover:shadow-blue-950/50 hover:-translate-y-0.5 ${
        fixedWidth ? 'w-[310px] sm:w-[345px] shrink-0' : ''
      }`}
    >
      <div>
        <div className="flex items-center gap-4 mb-4">
          <div className="w-16 h-16 rounded-2xl overflow-hidden border border-slate-700 bg-slate-900 shrink-0 shadow-sm">
            <img
              src={project.image}
              alt={project.name}
              loading="eager"
              decoding="async"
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
  );

  return (
    <section id="portfolio" className="bg-[#090d16] py-16 md:py-24 border-b border-slate-800/70 overflow-hidden">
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
      </div>

      {useMarquee ? (
        /* Smooth Auto-Scrolling Infinite Marquee (pauses immediately on mouse hover / focus) */
        <div className="portfolio-marquee-viewport relative max-w-[1440px] mx-auto overflow-hidden py-2">
          {/* Subtle Edge Fade Masks */}
          <div className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-24 z-10 bg-gradient-to-r from-[#090d16] to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-24 z-10 bg-gradient-to-l from-[#090d16] to-transparent" />

          <div
            key={activeCategory}
            className="portfolio-marquee-track"
            style={{ animationDuration: `${Math.max(24, filtered.length * 6)}s` }}
          >
            {/* First Track */}
            <div className="flex gap-6 pr-6">
              {filtered.map((project, idx) => renderCard(project, `a-${project.name}-${idx}`, true))}
            </div>
            {/* Seamless Duplicate Track */}
            <div className="flex gap-6 pr-6" aria-hidden="true">
              {filtered.map((project, idx) => renderCard(project, `b-${project.name}-${idx}`, true))}
            </div>
          </div>
        </div>
      ) : (
        /* Clean centered grid for narrow categories (1–2 projects) */
        <div className="max-w-4xl mx-auto px-5 sm:px-6 grid sm:grid-cols-2 gap-6">
          {filtered.map((project, idx) => renderCard(project, `s-${project.name}-${idx}`, false))}
        </div>
      )}
    </section>
  );
};
