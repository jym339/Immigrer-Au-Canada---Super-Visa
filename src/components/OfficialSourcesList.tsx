import React from 'react';
import { ExternalLink } from 'lucide-react';
import { Language, OfficialSource } from '../../types';
import { useLanguage } from '../context/LanguageContext';
import { LAST_VERIFIED_NOTE, OFFICIAL_LINKS } from '../data/siteConfig';

function localizeOfficialUrl(url: string, lang: Language): string {
  const entries = Object.values(OFFICIAL_LINKS);
  for (const pair of entries) {
    if (pair.FR === url || pair.EN === url) {
      return pair[lang];
    }
  }
  return url;
}

interface OfficialSourcesListProps {
  sources: OfficialSource[];
  title?: string;
  compact?: boolean;
}

export const OfficialSourcesList: React.FC<OfficialSourcesListProps> = ({
  sources,
  title,
  compact = false,
}) => {
  const { lang } = useLanguage();
  const heading = title ?? (lang === 'FR' ? 'Sources officielles' : 'Official sources');

  return (
    <div className={compact ? 'space-y-3' : 'bg-slate-50 border border-slate-200 rounded-2xl p-6 sm:p-8'}>
      <h3 className="font-heading text-lg font-bold text-slate-900 mb-3">{heading}</h3>
      <ul className="space-y-2.5">
        {sources.map((source) => (
          <li key={source.url}>
            <a
              href={localizeOfficialUrl(source.url, lang)}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-start gap-2 text-sm font-medium text-slate-700 hover:text-canada-red transition-colors"
            >
              <ExternalLink
                className="w-4 h-4 mt-0.5 shrink-0 text-slate-400 group-hover:text-canada-red transition-colors"
                aria-hidden="true"
              />
              <span className="underline decoration-slate-300 underline-offset-4 group-hover:decoration-canada-red">
                {source.label[lang]}
              </span>
            </a>
          </li>
        ))}
      </ul>
      <p className="mt-5 pt-4 border-t border-slate-200 text-xs text-slate-500 leading-relaxed">
        {LAST_VERIFIED_NOTE[lang]}
      </p>
    </div>
  );
};
