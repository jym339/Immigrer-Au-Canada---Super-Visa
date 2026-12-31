import React from 'react';
import { Check, ExternalLink, UserCheck } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { UI_COPY } from '../data/uiCopy';
import { OFFICIAL_LINKS } from '../data/siteConfig';

export const RolesComparisonSection: React.FC = () => {
  const { lang } = useLanguage();
  const copy = UI_COPY[lang].rolesComparison;

  return (
    <div className="space-y-8">
      <div className="max-w-2xl">
        <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-4">
          {copy.title}
        </h2>
        <p className="text-base text-slate-600 leading-relaxed">{copy.subtitle}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 border border-slate-200 rounded-2xl overflow-hidden bg-white">
        <div className="p-6 sm:p-8 border-b md:border-b-0 md:border-r border-slate-200">
          <h3 className="font-heading text-lg font-bold text-slate-900 pb-4 mb-5 border-b border-slate-100">
            {copy.ourRoleTitle}
          </h3>
          <ul className="space-y-3.5">
            {copy.ourRoleItems.map((item) => (
              <li key={item} className="flex items-start gap-3 text-[15px] text-slate-700">
                <Check className="w-4 h-4 text-canada-red mt-1 shrink-0" strokeWidth={2.5} aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="p-6 sm:p-8 bg-slate-50/70">
          <h3 className="font-heading text-lg font-bold text-slate-900 pb-4 mb-5 border-b border-slate-200/80">
            {copy.yourRoleTitle}
          </h3>
          <ul className="space-y-3.5">
            {copy.yourRoleItems.map((item) => (
              <li key={item} className="flex items-start gap-3 text-[15px] text-slate-700">
                <UserCheck className="w-4 h-4 text-slate-700 mt-1 shrink-0" strokeWidth={2} aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-2 text-sm text-slate-600">
        <p className="max-w-2xl leading-relaxed">{copy.recommendation}</p>
        <a
          href={OFFICIAL_LINKS.ciccRegister[lang]}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 font-semibold text-slate-900 hover:text-canada-red transition-colors whitespace-nowrap shrink-0 underline decoration-slate-300 underline-offset-4 hover:decoration-canada-red"
        >
          <span>{copy.verifyLink}</span>
          <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
};
