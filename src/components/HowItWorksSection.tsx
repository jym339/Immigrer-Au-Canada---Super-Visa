import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { UI_COPY } from '../data/uiCopy';

export const HowItWorksSection: React.FC = () => {
  const { lang } = useLanguage();
  const copy = UI_COPY[lang].howItWorks;

  return (
    <section id="comment-ca-marche" className="py-16 sm:py-24 bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12 sm:mb-14">
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold tracking-tight text-white mb-4">
            {copy.title}
          </h2>
          <p className="text-base text-slate-300 leading-relaxed">{copy.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
          {copy.steps.map((step) => (
            <div
              key={step.num}
              className="border-t border-slate-700 pt-6 flex flex-col"
            >
              <span className="font-heading text-sm font-bold text-canada-red tabular-nums mb-3">
                {step.num}
              </span>
              <h3 className="font-heading text-lg font-bold text-white mb-2.5 leading-snug">
                {step.title}
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>

        <p className="mt-10 pt-6 border-t border-slate-800 text-xs sm:text-sm text-slate-400 max-w-3xl">
          {copy.note}
        </p>
      </div>
    </section>
  );
};
