import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ExternalLink,
  MessageCircle,
  Search,
  FolderOpen,
  FileCog,
  CheckSquare,
  CalendarClock,
  Laptop,
  Check,
  Info,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { IMAGES, UI_COPY } from '../data/uiCopy';
import { SERVICES_DATA } from '../data/servicesData';
import { FAQ_ITEMS } from '../data/faqData';
import {
  buildWhatsAppUrl,
  DEFAULT_WHATSAPP_MESSAGES,
  OFFICIAL_LINKS,
  ROUTE_WHATSAPP_MESSAGES,
} from '../data/siteConfig';
import { EditorialImage } from '../components/EditorialImage';
import { ServiceIcon } from '../components/ServiceIcon';
import { RolesComparisonSection } from '../components/RolesComparisonSection';
import { HowItWorksSection } from '../components/HowItWorksSection';
import { FaqAccordion } from '../components/FaqAccordion';
import { ContactFormSection } from '../components/ContactFormSection';

const HELP_ICONS = [Search, FolderOpen, FileCog, CheckSquare, CalendarClock, Laptop];

export const HomePage: React.FC = () => {
  const { lang } = useLanguage();
  const copy = UI_COPY[lang];
  const whatsappUrl = buildWhatsAppUrl(DEFAULT_WHATSAPP_MESSAGES[lang]);
  const eeWhatsappUrl = buildWhatsAppUrl(ROUTE_WHATSAPP_MESSAGES['/entree-express'][lang]);
  const previewFaqs = FAQ_ITEMS.slice(0, 6);

  return (
    <div>
      {/* HERO SECTION */}
      <section className="relative bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-sm font-semibold text-canada-red mb-4 tracking-normal">
                {copy.hero.badge}
              </p>
              <h1 className="font-heading text-[clamp(2rem,3.6vw,3.35rem)] font-extrabold text-slate-900 leading-[1.12] tracking-tight mb-6">
                {copy.hero.title}
              </h1>
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl mb-8">
                {copy.hero.description}
              </p>

              <div className="flex flex-col sm:flex-row gap-3.5 mb-6">
                <a
                  href="#services"
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="inline-flex items-center justify-center gap-2 bg-canada-red hover:bg-canada-red-dark text-white font-semibold text-[15px] px-6 py-3.5 rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[48px]"
                >
                  <span>{copy.hero.primaryCta}</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-white hover:bg-slate-50 text-slate-900 border border-slate-300 font-semibold text-[15px] px-6 py-3.5 rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[48px]"
                >
                  <MessageCircle className="w-4 h-4 text-[#16A34A] shrink-0" aria-hidden="true" />
                  <span>{copy.hero.secondaryCta}</span>
                </a>
              </div>

              <div className="space-y-3 pt-5 border-t border-slate-200 max-w-xl">
                <p className="text-sm font-semibold text-slate-800">{copy.hero.reassurance}</p>
                <p className="text-xs text-slate-500 leading-relaxed">{copy.hero.disclosure}</p>
              </div>
            </div>

            <div className="lg:col-span-6 flex">
              <EditorialImage
                src={IMAGES.hero}
                alt={copy.hero.imageAlt}
                fallbackTitle="Immigrer Au Canada"
                aspectClass="aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[440px]"
                className="border border-slate-200"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* FLAGSHIP SERVICE: ENTRÉE EXPRESS FRANCOPHONE */}
      <section id="entree-express" className="py-16 sm:py-24 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-center">
              <p className="text-sm font-semibold text-canada-red mb-3">
                {copy.expressEntrySection.badge}
              </p>
              <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-slate-900 leading-tight tracking-tight mb-5">
                {copy.expressEntrySection.title}
              </h2>
              <p className="text-base text-slate-600 leading-relaxed max-w-2xl mb-7">
                {copy.expressEntrySection.description}
              </p>

              <div className="bg-white border border-slate-200 rounded-xl p-5 flex items-start gap-3.5 max-w-2xl mb-7">
                <Info className="w-5 h-5 text-canada-red shrink-0 mt-0.5" aria-hidden="true" />
                <div className="space-y-1">
                  <p className="text-sm font-bold text-slate-900">
                    {copy.expressEntrySection.noticeTitle}
                  </p>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {copy.expressEntrySection.noticeBody}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <Link
                  to="/entree-express"
                  className="inline-flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-semibold text-sm px-5 py-3 rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[44px]"
                >
                  <span>{copy.expressEntrySection.primaryCta}</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </Link>
                <a
                  href={OFFICIAL_LINKS.expressEntryFrench[lang]}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-white hover:bg-slate-100 text-slate-900 border border-slate-300 font-semibold text-sm px-5 py-3 rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[44px]"
                >
                  <span>{copy.expressEntrySection.officialCta}</span>
                  <ExternalLink className="w-4 h-4 shrink-0 text-slate-500" aria-hidden="true" />
                </a>
                <a
                  href={eeWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 text-canada-red hover:text-canada-red-dark font-semibold text-sm px-3 py-3 transition-colors whitespace-nowrap shrink-0 min-h-[44px] underline underline-offset-4"
                >
                  <span>{copy.expressEntrySection.supportCta}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 flex">
              <EditorialImage
                src={IMAGES.expressEntry}
                alt={SERVICES_DATA[0].imageAlt?.[lang] ?? 'Entrée express'}
                fallbackTitle="Entrée express"
                aspectClass="aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[380px]"
                className="border border-slate-200"
              />
            </div>
          </div>

          {/* 4 LANGUAGE ABILITIES VISUAL */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 lg:p-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
              <div className="max-w-2xl">
                <h3 className="font-heading text-xl sm:text-2xl font-bold text-slate-900 mb-2">
                  {copy.expressEntrySection.abilitiesTitle}
                </h3>
                <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                  {copy.expressEntrySection.abilitiesSubtitle}
                </p>
              </div>
              <a
                href={OFFICIAL_LINKS.expressEntryCrsTool[lang]}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-900 hover:text-canada-red transition-colors whitespace-nowrap shrink-0 underline decoration-slate-300 underline-offset-4"
              >
                <span>{copy.expressEntrySection.crsLinkLabel}</span>
                <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {copy.expressEntrySection.abilities.map((ability) => (
                <div
                  key={ability.code}
                  className="bg-slate-50 border border-slate-200 rounded-xl p-5 flex flex-col justify-between"
                >
                  <div>
                    <p className="text-xs font-bold text-canada-red tabular-nums mb-2">
                      {ability.code} · {lang === 'FR' ? 'Seuil publié : NCLC 7*' : 'Published target: NCLC 7*'}
                    </p>
                    <h4 className="font-heading text-base font-bold text-slate-900 mb-2">
                      {ability.title}
                    </h4>
                    <p className="text-sm text-slate-600 leading-relaxed">{ability.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-5 text-xs text-slate-500">
              {lang === 'FR'
                ? '* Sous réserve des critères actuels publiés par IRCC sur Canada.ca. L’atteinte du seuil NCLC 7 doit être combinée à un programme admissible dans Entrée express.'
                : '* Subject to current criteria published by IRCC on Canada.ca. Achieving NCLC 7 must be combined with an eligible Express Entry program.'}
            </p>
          </div>

          {/* KEY CONCEPTS GRID */}
          <div>
            <h3 className="font-heading text-xl sm:text-2xl font-bold text-slate-900 mb-6">
              {copy.expressEntrySection.topicsTitle}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-7 border-t border-slate-200 pt-7">
              {copy.expressEntrySection.topics.map((topic) => (
                <div key={topic.title} className="space-y-2">
                  <h4 className="font-heading text-base font-bold text-slate-900 leading-snug">
                    {topic.title}
                  </h4>
                  <p className="text-sm text-slate-600 leading-relaxed">{topic.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* 8-STEP EDUCATIONAL TIMELINE */}
          <div className="border-t border-slate-200 pt-10">
            <h3 className="font-heading text-xl sm:text-2xl font-bold text-slate-900 mb-8">
              {copy.expressEntrySection.timelineTitle}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {copy.expressEntrySection.timeline.map((item) => (
                <div
                  key={item.step}
                  className="bg-white border border-slate-200 rounded-xl p-5 flex items-start gap-3.5"
                >
                  <span className="font-heading text-sm font-extrabold text-canada-red tabular-nums shrink-0 mt-0.5">
                    {item.step}
                  </span>
                  <p className="text-sm font-semibold text-slate-800 leading-snug">
                    {item.title}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* OUR SERVICES — 7 CARDS */}
      <section id="services" className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-4">
              {copy.servicesSection.title}
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              {copy.servicesSection.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES_DATA.map((service) => (
              <Link
                key={service.slug}
                to={service.path}
                className={`group rounded-2xl p-6 sm:p-7 border transition-all duration-200 flex flex-col justify-between ${
                  service.featured
                    ? 'md:col-span-2 lg:col-span-2 bg-slate-900 text-white border-slate-900 hover:bg-slate-800'
                    : 'bg-white text-slate-900 border-slate-200 hover:border-slate-400'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-5">
                    <span
                      className={`w-11 h-11 rounded-xl inline-flex items-center justify-center shrink-0 ${
                        service.featured
                          ? 'bg-canada-red text-white'
                          : 'bg-slate-100 text-slate-800 group-hover:bg-red-50 group-hover:text-canada-red transition-colors'
                      }`}
                    >
                      <ServiceIcon iconKey={service.iconKey} className="w-5 h-5" />
                    </span>
                    {service.featured && (
                      <span className="text-xs font-semibold text-red-300">
                        {copy.servicesSection.featuredLabel}
                      </span>
                    )}
                  </div>
                  <h3
                    className={`font-heading text-xl font-bold mb-2.5 leading-snug ${
                      service.featured ? 'text-white' : 'text-slate-900'
                    }`}
                  >
                    {service.title[lang]}
                  </h3>
                  <p
                    className={`text-sm sm:text-[15px] leading-relaxed mb-6 ${
                      service.featured ? 'text-slate-300 max-w-2xl' : 'text-slate-600'
                    }`}
                  >
                    {service.cardDescription[lang]}
                  </p>
                </div>

                <span
                  className={`inline-flex items-center gap-1.5 text-sm font-semibold ${
                    service.featured
                      ? 'text-white group-hover:text-red-300'
                      : 'text-canada-red'
                  }`}
                >
                  <span>{copy.servicesSection.learnMore}</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* WHAT WE ACTUALLY DO */}
      <section className="py-16 sm:py-24 bg-slate-50 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          <div>
            <div className="max-w-2xl mb-12">
              <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-4">
                {copy.whatWeDo.title}
              </h2>
              <p className="text-base text-slate-600 leading-relaxed">{copy.whatWeDo.subtitle}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {copy.whatWeDo.items.map((item, idx) => {
                const Icon = HELP_ICONS[idx] ?? Search;
                return (
                  <div
                    key={item.num}
                    className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <Icon className="w-5 h-5 text-canada-red" strokeWidth={1.75} aria-hidden="true" />
                      <span className="text-xs font-bold text-slate-400 tabular-nums">
                        {item.num}
                      </span>
                    </div>
                    <h3 className="font-heading text-lg font-bold text-slate-900 mb-2">
                      {item.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>

          <RolesComparisonSection />
        </div>
      </section>

      {/* HOW IT WORKS */}
      <HowItWorksSection />

      {/* WHY CHOOSE US */}
      <section className="py-16 sm:py-24 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-5">
              <EditorialImage
                src={IMAGES.workspace}
                alt={copy.about.imageAlt}
                fallbackTitle="Immigrer Au Canada"
                aspectClass="aspect-[4/3]"
                className="border border-slate-200"
              />
            </div>

            <div className="lg:col-span-7 space-y-6">
              <div>
                <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-4">
                  {copy.whyChooseUs.title}
                </h2>
                <p className="text-base text-slate-600 leading-relaxed max-w-2xl">
                  {copy.whyChooseUs.subtitle}
                </p>
              </div>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4 pt-2 border-t border-slate-200">
                {copy.whyChooseUs.items.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[15px] font-medium text-slate-800 pt-2">
                    <Check className="w-4 h-4 text-canada-red shrink-0 mt-1" strokeWidth={2.5} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-2">
                <Link
                  to="/a-propos"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-slate-900 hover:text-canada-red transition-colors underline decoration-slate-300 underline-offset-4 hover:decoration-canada-red"
                >
                  <span>{lang === 'FR' ? 'En savoir plus sur notre approche' : 'Learn more about our approach'}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ PREVIEW */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <div>
              <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-2">
                {copy.faqPreview.title}
              </h2>
              <p className="text-base text-slate-600">{copy.faqPreview.subtitle}</p>
            </div>
            <Link
              to="/faq"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-canada-red hover:text-canada-red-dark whitespace-nowrap shrink-0"
            >
              <span>{copy.faqPreview.viewAll}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
          <FaqAccordion items={previewFaqs} />
        </div>
      </section>

      {/* CONTACT SECTION */}
      <ContactFormSection defaultSubject="entree-express-fr" />
    </div>
  );
};
