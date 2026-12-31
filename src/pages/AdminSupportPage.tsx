import React from 'react';
import {
  Search,
  FolderOpen,
  FileCog,
  CheckSquare,
  CalendarClock,
  Laptop,
  MessageCircle,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { IMAGES, UI_COPY } from '../data/uiCopy';
import { buildWhatsAppUrl, GLOBAL_OFFICIAL_SOURCES, ROUTE_WHATSAPP_MESSAGES } from '../data/siteConfig';
import { EditorialImage } from '../components/EditorialImage';
import { RolesComparisonSection } from '../components/RolesComparisonSection';
import { HowItWorksSection } from '../components/HowItWorksSection';
import { OfficialSourcesList } from '../components/OfficialSourcesList';
import { ContactFormSection } from '../components/ContactFormSection';

const HELP_ICONS = [Search, FolderOpen, FileCog, CheckSquare, CalendarClock, Laptop];

export const AdminSupportPage: React.FC = () => {
  const { lang } = useLanguage();
  const copy = UI_COPY[lang];
  const whatsappUrl = buildWhatsAppUrl(ROUTE_WHATSAPP_MESSAGES['/accompagnement-administratif'][lang]);

  return (
    <div>
      <section className="bg-white border-b border-slate-200 py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7 space-y-5">
            <p className="text-sm font-semibold text-canada-red">
              {lang === 'FR' ? 'Nos services administratifs' : 'Our administrative services'}
            </p>
            <h1 className="font-heading text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight leading-[1.12]">
              {copy.whatWeDo.title}
            </h1>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
              {copy.whatWeDo.subtitle}
            </p>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-canada-red hover:bg-canada-red-dark text-white font-semibold text-sm px-5 py-3 rounded-lg transition-colors min-h-[44px]"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>{copy.servicePage.whatsappBtn}</span>
            </a>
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
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {copy.whatWeDo.items.map((item, idx) => {
            const Icon = HELP_ICONS[idx] ?? Search;
            return (
              <div key={item.num} className="bg-white border border-slate-200 rounded-2xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <Icon className="w-5 h-5 text-canada-red" strokeWidth={1.75} aria-hidden="true" />
                  <span className="text-xs font-bold text-slate-400 tabular-nums">{item.num}</span>
                </div>
                <h2 className="font-heading text-lg font-bold text-slate-900 mb-2">{item.title}</h2>
                <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <RolesComparisonSection />
          <OfficialSourcesList sources={GLOBAL_OFFICIAL_SOURCES} />
        </div>
      </section>

      <HowItWorksSection />
      <ContactFormSection defaultSubject="organisation-documents" compactHeader />
    </div>
  );
};
