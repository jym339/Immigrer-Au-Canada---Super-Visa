import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, ExternalLink, Info, MessageCircle, UserCheck } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { getServiceBySlug } from '../data/servicesData';
import { UI_COPY } from '../data/uiCopy';
import { buildWhatsAppUrl, OFFICIAL_LINKS } from '../data/siteConfig';
import { EditorialImage } from '../components/EditorialImage';
import { OfficialSourcesList } from '../components/OfficialSourcesList';
import { FaqAccordion } from '../components/FaqAccordion';
import { ContactFormSection } from '../components/ContactFormSection';

export const ExpressEntryPage: React.FC = () => {
  const { lang } = useLanguage();
  const service = getServiceBySlug('entree-express');
  const eeCopy = UI_COPY[lang].expressEntrySection;
  const labels = UI_COPY[lang].servicePage;

  if (!service) return null;

  const whatsappUrl = buildWhatsAppUrl(service.whatsappMessage[lang]);

  return (
    <div>
      {/* HERO */}
      <section className="bg-white border-b border-slate-200 py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            to="/#services"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-canada-red mb-6 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>{labels.backToServices}</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-center">
              <p className="text-sm font-semibold text-canada-red mb-3">{service.badge[lang]}</p>
              <h1 className="font-heading text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight leading-[1.12] mb-5">
                {lang === 'FR'
                  ? 'Entrée express et compétence linguistique en français'
                  : 'Express Entry & French-language proficiency'}
              </h1>
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl mb-7">
                {service.heroSummary[lang]}
              </p>

              <div className="flex flex-wrap gap-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-canada-red hover:bg-canada-red-dark text-white font-semibold text-sm px-5 py-3 rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[44px]"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>{labels.whatsappBtn}</span>
                </a>
                <a
                  href={OFFICIAL_LINKS.expressEntryFrench[lang]}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-white hover:bg-slate-50 text-slate-900 border border-slate-300 font-semibold text-sm px-5 py-3 rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[44px]"
                >
                  <span>{eeCopy.officialCta}</span>
                  <ExternalLink className="w-4 h-4 text-slate-500" aria-hidden="true" />
                </a>
                <a
                  href={OFFICIAL_LINKS.expressEntryCrsTool[lang]}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-semibold text-sm px-5 py-3 rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[44px]"
                >
                  <span>{eeCopy.crsLinkLabel}</span>
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 flex">
              {service.image && (
                <EditorialImage
                  src={service.image}
                  alt={service.imageAlt?.[lang] ?? service.title[lang]}
                  aspectClass="aspect-[4/3] lg:aspect-auto lg:h-full"
                  className="border border-slate-200"
                  priority
                />
              )}
            </div>
          </div>
        </div>
      </section>

      {/* OVERVIEW + NOTICE */}
      <section className="py-14 sm:py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-8 space-y-5">
            <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-slate-900">
              {service.overviewTitle[lang]}
            </h2>
            {service.overviewParagraphs.map((p, idx) => (
              <p key={idx} className="text-[15px] sm:text-base text-slate-700 leading-relaxed">
                {p[lang]}
              </p>
            ))}

            <div className="bg-white border border-slate-200 rounded-xl p-5 flex items-start gap-3.5 mt-4">
              <Info className="w-5 h-5 text-canada-red shrink-0 mt-0.5" aria-hidden="true" />
              <div className="space-y-1">
                <p className="text-sm font-bold text-slate-900">{eeCopy.noticeTitle}</p>
                <p className="text-sm text-slate-600 leading-relaxed">{eeCopy.noticeBody}</p>
              </div>
            </div>

            {service.specialNotice && (
              <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-1">
                <p className="text-sm font-bold text-slate-900">{service.specialNotice.title[lang]}</p>
                <p className="text-sm text-slate-600 leading-relaxed">{service.specialNotice.body[lang]}</p>
              </div>
            )}
          </div>

          <div className="lg:col-span-4 space-y-5">
            <div className="bg-white border border-slate-200 rounded-2xl p-6">
              <h3 className="font-heading text-lg font-bold text-slate-900 mb-4">
                {labels.audienceTitle}
              </h3>
              <ul className="space-y-3">
                {service.audienceItems.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-700 leading-relaxed">
                    <Check className="w-4 h-4 text-canada-red mt-0.5 shrink-0" aria-hidden="true" />
                    <span>{item[lang]}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 4 ABILITIES & TEF / TCF */}
      <section className="py-14 sm:py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-3xl">
            <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-slate-900 mb-3">
              {eeCopy.abilitiesTitle}
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">{eeCopy.abilitiesSubtitle}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {eeCopy.abilities.map((ability) => (
              <div key={ability.code} className="bg-slate-50 border border-slate-200 rounded-xl p-6">
                <p className="text-xs font-bold text-canada-red tabular-nums mb-2">
                  {ability.code} · NCLC 7*
                </p>
                <h3 className="font-heading text-lg font-bold text-slate-900 mb-2">
                  {ability.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">{ability.desc}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
            <div className="border border-slate-200 rounded-2xl p-6 sm:p-7">
              <h3 className="font-heading text-lg font-bold text-slate-900 mb-2">TEF Canada</h3>
              <p className="text-sm text-slate-600 leading-relaxed mb-4">
                {lang === 'FR'
                  ? 'Test d’évaluation de français reconnu par IRCC pour les démarches fédérales. Évalue les quatre compétences linguistiques et se convertit sur l’échelle NCLC selon le tableau officiel publié par IRCC.'
                  : 'Test d’évaluation de français recognized by IRCC for federal pathways. Assesses all four language abilities and converts to the NCLC scale via IRCC’s official conversion table.'}
              </p>
              <a
                href={OFFICIAL_LINKS.expressEntryLanguageTests[lang]}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-canada-red hover:text-canada-red-dark"
              >
                <span>{lang === 'FR' ? 'Tableaux officiels TEF Canada' : 'Official TEF Canada tables'}</span>
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
            <div className="border border-slate-200 rounded-2xl p-6 sm:p-7">
              <h3 className="font-heading text-lg font-bold text-slate-900 mb-2">TCF Canada</h3>
              <p className="text-sm text-slate-600 leading-relaxed mb-4">
                {lang === 'FR'
                  ? 'Test de connaissance du français reconnu par IRCC pour Entrée express. Évalue également les quatre compétences et dispose de sa propre grille officielle de correspondance NCLC.'
                  : 'Test de connaissance du français recognized by IRCC for Express Entry. Also assesses all four abilities with its own official NCLC equivalency table.'}
              </p>
              <a
                href={OFFICIAL_LINKS.expressEntryLanguageTests[lang]}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-canada-red hover:text-canada-red-dark"
              >
                <span>{lang === 'FR' ? 'Tableaux officiels TCF Canada' : 'Official TCF Canada tables'}</span>
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* CONDITIONS + DOCUMENTS */}
      <section className="py-14 sm:py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7 space-y-6">
            <div>
              <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-slate-900 mb-3">
                {labels.conditionsTitle}
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {service.conditionsIntro[lang]}
              </p>
            </div>
            <div className="divide-y divide-slate-200 border-y border-slate-200">
              {service.conditionsItems.map((item, idx) => (
                <div key={idx} className="py-5 space-y-1.5">
                  <h3 className="font-heading text-base font-bold text-slate-900">
                    {item.title[lang]}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{item.description[lang]}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-7">
              <h2 className="font-heading text-xl font-bold text-slate-900 mb-5">
                {labels.documentsTitle}
              </h2>
              <ul className="space-y-3.5">
                {service.documentsItems.map((doc, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm text-slate-700 leading-relaxed">
                    <Check className="w-4 h-4 text-canada-red mt-0.5 shrink-0" aria-hidden="true" />
                    <span>{doc[lang]}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 8-STEP TIMELINE */}
      <section className="py-14 sm:py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-slate-900">
            {labels.stepsTitle}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {service.stepsItems.map((step, idx) => (
              <div key={idx} className="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-2">
                <h3 className="font-heading text-sm font-bold text-slate-900 leading-snug">
                  {step.title[lang]}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {step.description[lang]}
                </p>
              </div>
            ))}
          </div>

          {/* ATTENTION + SUPPORT / CLIENT ROLE */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-4">
            <div className="border border-slate-200 rounded-2xl p-6 sm:p-7">
              <h3 className="font-heading text-lg font-bold text-slate-900 mb-4">
                {labels.ourSupportTitle}
              </h3>
              <ul className="space-y-3">
                {service.ourSupportItems.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-700 leading-relaxed">
                    <Check className="w-4 h-4 text-canada-red mt-0.5 shrink-0" aria-hidden="true" />
                    <span>{item[lang]}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 sm:p-7">
              <h3 className="font-heading text-lg font-bold text-slate-900 mb-4">
                {labels.clientTitle}
              </h3>
              <ul className="space-y-3">
                {service.clientResponsibilityItems.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-700 leading-relaxed">
                    <UserCheck className="w-4 h-4 text-slate-700 mt-0.5 shrink-0" aria-hidden="true" />
                    <span>{item[lang]}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 sm:p-7">
            <h3 className="font-heading text-lg font-bold text-slate-900 mb-3">
              {labels.attentionTitle}
            </h3>
            <ul className="space-y-2.5">
              {service.attentionPoints.map((pt, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-700 leading-relaxed">
                  <Info className="w-4 h-4 text-slate-500 mt-0.5 shrink-0" aria-hidden="true" />
                  <span>{pt[lang]}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* FAQ + OFFICIAL SOURCES */}
      <section className="py-14 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7 space-y-6">
            <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-slate-900">
              {labels.faqTitle}
            </h2>
            <FaqAccordion
              items={service.faqs.map((f, i) => ({
                id: `ee-${i}`,
                question: f.question,
                answer: f.answer,
              }))}
              defaultOpenFirst
            />
            <Link
              to="/faq"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-canada-red hover:text-canada-red-dark"
            >
              <span>{lang === 'FR' ? 'Consulter la FAQ complète' : 'View full FAQ'}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="lg:col-span-5">
            <OfficialSourcesList sources={service.officialSources} title={labels.sourcesTitle} />
          </div>
        </div>
      </section>

      <ContactFormSection defaultSubject="entree-express-fr" compactHeader />
    </div>
  );
};
