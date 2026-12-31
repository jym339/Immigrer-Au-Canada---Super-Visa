import React from 'react';
import { Check, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { IMAGES, UI_COPY } from '../data/uiCopy';
import { GLOBAL_OFFICIAL_SOURCES } from '../data/siteConfig';
import { EditorialImage } from '../components/EditorialImage';
import { OfficialSourcesList } from '../components/OfficialSourcesList';
import { ContactFormSection } from '../components/ContactFormSection';

export const AboutPage: React.FC = () => {
  const { lang } = useLanguage();
  const copy = UI_COPY[lang];

  return (
    <div>
      <section className="bg-white border-b border-slate-200 py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7 space-y-5">
            <p className="text-sm font-semibold text-canada-red">{copy.about.badge}</p>
            <h1 className="font-heading text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight leading-[1.12]">
              {copy.about.title}
            </h1>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
              {copy.about.subtitle}
            </p>
          </div>
          <div className="lg:col-span-5">
            <EditorialImage
              src={IMAGES.workspace}
              alt={copy.about.imageAlt}
              aspectClass="aspect-[4/3]"
              className="border border-slate-200"
              priority
            />
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white border border-slate-200 rounded-2xl p-7 space-y-3">
              <h2 className="font-heading text-xl font-bold text-slate-900">
                {copy.about.missionTitle}
              </h2>
              <p className="text-[15px] text-slate-600 leading-relaxed">{copy.about.missionBody}</p>
            </div>
            <div className="bg-white border border-slate-200 rounded-2xl p-7 space-y-3">
              <h2 className="font-heading text-xl font-bold text-slate-900">
                {copy.about.audienceTitle}
              </h2>
              <p className="text-[15px] text-slate-600 leading-relaxed">{copy.about.audienceBody}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 border border-slate-200 rounded-2xl overflow-hidden bg-white">
            <div className="p-7 border-b md:border-b-0 md:border-r border-slate-200">
              <h2 className="font-heading text-lg font-bold text-slate-900 mb-5">
                {copy.about.whatWeAreTitle}
              </h2>
              <ul className="space-y-3.5">
                {copy.about.whatWeAre.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm sm:text-[15px] text-slate-700 leading-relaxed">
                    <Check className="w-4 h-4 text-canada-red mt-1 shrink-0" strokeWidth={2.5} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-7 bg-slate-50/70">
              <h2 className="font-heading text-lg font-bold text-slate-900 mb-5">
                {copy.about.whatWeAreNotTitle}
              </h2>
              <ul className="space-y-3.5">
                {copy.about.whatWeAreNot.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm sm:text-[15px] text-slate-700 leading-relaxed">
                    <X className="w-4 h-4 text-slate-500 mt-1 shrink-0" strokeWidth={2.25} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <OfficialSourcesList sources={GLOBAL_OFFICIAL_SOURCES} />
        </div>
      </section>

      <ContactFormSection compactHeader />
    </div>
  );
};
