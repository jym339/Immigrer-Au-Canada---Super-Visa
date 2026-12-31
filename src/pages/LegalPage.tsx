import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { LEGAL_PAGES } from '../data/legalData';
import { OfficialSourcesList } from '../components/OfficialSourcesList';

interface LegalPageProps {
  slug: 'mentions-legales' | 'confidentialite' | 'conditions-utilisation' | 'avis-de-non-responsabilite';
}

export const LegalPage: React.FC<LegalPageProps> = ({ slug }) => {
  const { lang } = useLanguage();
  const page = LEGAL_PAGES[slug];

  if (!page) return null;

  const navItems: Array<{ slug: LegalPageProps['slug']; path: string; label: { FR: string; EN: string } }> = [
    { slug: 'mentions-legales', path: '/mentions-legales', label: { FR: 'Mentions légales', EN: 'Legal notice' } },
    { slug: 'confidentialite', path: '/confidentialite', label: { FR: 'Confidentialité', EN: 'Privacy' } },
    { slug: 'conditions-utilisation', path: '/conditions-utilisation', label: { FR: 'Conditions d’utilisation', EN: 'Terms of use' } },
    { slug: 'avis-de-non-responsabilite', path: '/avis-de-non-responsabilite', label: { FR: 'Avis de non-responsabilité', EN: 'Disclaimer' } },
  ];

  return (
    <div className="bg-white py-14 sm:py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <header className="space-y-4 border-b border-slate-200 pb-8">
          <nav aria-label={lang === 'FR' ? 'Pages légales' : 'Legal pages'} className="flex flex-wrap gap-2 pb-2">
            {navItems.map((item) => (
              <Link
                key={item.slug}
                to={item.path}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                  item.slug === slug
                    ? 'bg-slate-900 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {item.label[lang]}
              </Link>
            ))}
          </nav>

          <h1 className="font-heading text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            {page.title[lang]}
          </h1>
          <p className="text-base text-slate-600 leading-relaxed">{page.subtitle[lang]}</p>
        </header>

        <div className="space-y-10">
          {page.sections.map((section, idx) => (
            <section key={idx} className="space-y-3.5">
              <h2 className="font-heading text-xl font-bold text-slate-900">
                {section.heading[lang]}
              </h2>
              {section.paragraphs.map((p, pIdx) => (
                <p key={pIdx} className="text-[15px] text-slate-700 leading-relaxed">
                  {p[lang]}
                </p>
              ))}
              {section.bullets && (
                <ul className="list-disc pl-5 space-y-2 text-[15px] text-slate-700">
                  {section.bullets.map((b, bIdx) => (
                    <li key={bIdx}>{b[lang]}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        <OfficialSourcesList sources={page.sources} />
      </div>
    </div>
  );
};
