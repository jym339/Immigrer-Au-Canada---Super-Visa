import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Check, Info, MessageCircle, UserCheck } from 'lucide-react';
import { ServiceSlug } from '../../types';
import { useLanguage } from '../context/LanguageContext';
import { getServiceBySlug, SERVICES_DATA } from '../data/servicesData';
import { UI_COPY } from '../data/uiCopy';
import { buildWhatsAppUrl } from '../data/siteConfig';
import { EditorialImage } from '../components/EditorialImage';
import { ServiceIcon } from '../components/ServiceIcon';
import { OfficialSourcesList } from '../components/OfficialSourcesList';
import { FaqAccordion } from '../components/FaqAccordion';
import { ContactFormSection } from '../components/ContactFormSection';

const SUBJECT_MAP: Record<ServiceSlug, string> = {
  'entree-express': 'entree-express-fr',
  'super-visa': 'super-visa',
  'permis-etudes': 'permis-etudes',
  'permis-travail': 'permis-travail',
  'travailler-pendant-etudes': 'travail-etudes',
  'visa-visiteur': 'visa-visiteur',
  'mobilite-francophone': 'mobilite-francophone',
};

interface ServiceDetailPageProps {
  slug: ServiceSlug;
}

export const ServiceDetailPage: React.FC<ServiceDetailPageProps> = ({ slug }) => {
  const { lang } = useLanguage();
  const service = getServiceBySlug(slug);
  const labels = UI_COPY[lang].servicePage;

  if (!service) return null;

  const whatsappUrl = buildWhatsAppUrl(service.whatsappMessage[lang]);
  const otherServices = SERVICES_DATA.filter((s) => s.slug !== slug).slice(0, 3);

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

          <div
            className={`grid grid-cols-1 gap-10 lg:gap-12 items-stretch ${
              service.image ? 'lg:grid-cols-12' : 'max-w-4xl'
            }`}
          >
            <div className={`${service.image ? 'lg:col-span-7' : ''} flex flex-col justify-center`}>
              <div className="flex items-center gap-2.5 text-sm font-semibold text-canada-red mb-3">
                <ServiceIcon iconKey={service.iconKey} className="w-4 h-4 shrink-0" />
                <span>{service.badge[lang]}</span>
              </div>
              <h1 className="font-heading text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight leading-[1.12] mb-5">
                {service.title[lang]}
              </h1>
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed mb-7">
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
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="inline-flex items-center justify-center bg-white hover:bg-slate-50 text-slate-900 border border-slate-300 font-semibold text-sm px-5 py-3 rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[44px]"
                >
                  {labels.contactBtn}
                </a>
              </div>
            </div>

            {service.image && (
              <div className="lg:col-span-5 flex">
                <EditorialImage
                  src={service.image}
                  alt={service.imageAlt?.[lang] ?? service.title[lang]}
                  aspectClass="aspect-[4/3] lg:aspect-auto lg:h-full"
                  className="border border-slate-200"
                  priority
                />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* OVERVIEW & AUDIENCE */}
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

            {service.specialNotice && (
              <div className="bg-white border border-slate-200 rounded-xl p-5 flex items-start gap-3.5 mt-4">
                <Info className="w-5 h-5 text-canada-red shrink-0 mt-0.5" aria-hidden="true" />
                <div className="space-y-1">
                  <p className="text-sm font-bold text-slate-900">
                    {service.specialNotice.title[lang]}
                  </p>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {service.specialNotice.body[lang]}
                  </p>
                </div>
              </div>
            )}
          </div>

          <div className="lg:col-span-4">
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

      {/* CONDITIONS + DOCUMENTS */}
      <section className="py-14 sm:py-20 bg-white border-b border-slate-200">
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
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 sm:p-7">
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

      {/* STEPS + ATTENTION + SUPPORT / CLIENT */}
      <section className="py-14 sm:py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div>
            <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-slate-900 mb-8">
              {labels.stepsTitle}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {service.stepsItems.map((step, idx) => (
                <div key={idx} className="bg-white border border-slate-200 rounded-xl p-5 space-y-2">
                  <h3 className="font-heading text-sm font-bold text-slate-900 leading-snug">
                    {step.title[lang]}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {step.description[lang]}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-7">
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

            <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-7">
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

          <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-7">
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

      {/* FAQ + SOURCES + RELATED */}
      <section className="py-14 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-7 space-y-6">
              <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-slate-900">
                {labels.faqTitle}
              </h2>
              <FaqAccordion
                items={service.faqs.map((f, i) => ({
                  id: `${service.slug}-${i}`,
                  question: f.question,
                  answer: f.answer,
                }))}
                defaultOpenFirst
              />
            </div>
            <div className="lg:col-span-5">
              <OfficialSourcesList sources={service.officialSources} title={labels.sourcesTitle} />
            </div>
          </div>

          <div className="pt-10 border-t border-slate-200">
            <h3 className="font-heading text-lg font-bold text-slate-900 mb-5">
              {lang === 'FR' ? 'Autres démarches à découvrir' : 'Explore other pathways'}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {otherServices.map((other) => (
                <Link
                  key={other.slug}
                  to={other.path}
                  className="group border border-slate-200 hover:border-slate-400 rounded-xl p-5 transition-colors bg-white"
                >
                  <p className="font-heading text-base font-bold text-slate-900 group-hover:text-canada-red mb-1.5 transition-colors">
                    {other.title[lang]}
                  </p>
                  <p className="text-sm text-slate-600 leading-relaxed line-clamp-2">
                    {other.cardDescription[lang]}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <ContactFormSection defaultSubject={SUBJECT_MAP[slug]} compactHeader />
    </div>
  );
};
