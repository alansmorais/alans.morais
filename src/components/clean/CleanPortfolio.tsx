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
    <section id="portfolio" className="bg-[#F6F8FC] py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-5 sm:px-6">
        {/* Centered Header */}
        <div className="text-center max-w-2xl mx-auto mb-9">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-blue-600 mb-3">
            <span className="w-2 h-2 rounded-full bg-blue-600" />
            <span>{t.eyebrow}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-[40px] font-extrabold tracking-tight leading-[1.1] text-[#0B132B]">
            {t.titleMain}{' '}
            <span className="text-blue-600">{t.titleAccent}</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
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
                    ? 'bg-[#0B132B] text-white shadow-sm'
                    : 'bg-white text-slate-600 border border-slate-200 hover:border-slate-300 hover:text-[#0B132B]'
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>

        {/* Clean Airy Portfolio Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((project) => (
            <a
              key={project.name}
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-white rounded-3xl border border-slate-200/80 hover:border-blue-300 p-6 flex flex-col justify-between transition-all hover:shadow-lg hover:shadow-slate-900/5"
            >
              <div>
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-16 h-16 rounded-2xl overflow-hidden border border-slate-200 bg-slate-50 shrink-0 shadow-xs">
                    <img
                      src={project.image}
                      alt={project.name}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="min-w-0">
                    <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#EFF4FF] text-blue-700 text-[10px] font-bold mb-1">
                      {project.categoryLabel}
                    </span>
                    <h3 className="font-extrabold text-base text-[#0B132B] truncate">
                      {project.name}
                    </h3>
                    <p className="text-xs text-slate-500 truncate">{project.role}</p>
                  </div>
                </div>

                <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed">
                  {project.desc}
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-blue-600 group-hover:text-blue-700">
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
