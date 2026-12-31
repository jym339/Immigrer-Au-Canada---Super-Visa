import React from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink, Mail, Phone, MessageCircle } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { useLanguage } from '../context/LanguageContext';
import { UI_COPY } from '../data/uiCopy';
import { SERVICES_DATA } from '../data/servicesData';
import { SHORT_FOOTER_DISCLOSURE } from '../data/legalData';
import {
  buildWhatsAppUrl,
  CONTACT_INFO,
  DEFAULT_WHATSAPP_MESSAGES,
  OFFICIAL_LINKS,
} from '../data/siteConfig';

export const Footer: React.FC = () => {
  const { lang } = useLanguage();
  const copy = UI_COPY[lang];
  const whatsappUrl = buildWhatsAppUrl(DEFAULT_WHATSAPP_MESSAGES[lang]);

  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-slate-800">
          <div className="lg:col-span-4 space-y-5">
            <Link to="/" aria-label="Immigrer Au Canada">
              <BrandLogo variant="light" />
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              {copy.footer.tagline}
            </p>
            <div className="space-y-2.5 text-sm pt-1">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-slate-300 hover:text-white transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-canada-red shrink-0" aria-hidden="true" />
                <span className="tabular-nums">WhatsApp : {CONTACT_INFO.whatsappDisplay}</span>
              </a>
              <a
                href={CONTACT_INFO.phoneHref}
                className="flex items-center gap-2.5 text-slate-300 hover:text-white transition-colors"
              >
                <Phone className="w-4 h-4 text-canada-red shrink-0" aria-hidden="true" />
                <span className="tabular-nums">{CONTACT_INFO.phoneDisplay}</span>
              </a>
              <a
                href={CONTACT_INFO.emailHref}
                className="flex items-center gap-2.5 text-slate-300 hover:text-white transition-colors break-all"
              >
                <Mail className="w-4 h-4 text-canada-red shrink-0" aria-hidden="true" />
                <span>{CONTACT_INFO.email}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-heading text-sm font-bold text-white mb-4">
              {copy.footer.servicesTitle}
            </h3>
            <ul className="space-y-2.5 text-sm">
              {SERVICES_DATA.map((service) => (
                <li key={service.slug}>
                  <Link
                    to={service.path}
                    className="text-slate-400 hover:text-white transition-colors"
                  >
                    {service.title[lang]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-heading text-sm font-bold text-white mb-4">
              {copy.footer.companyTitle}
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/" className="text-slate-400 hover:text-white transition-colors">
                  {copy.nav.home}
                </Link>
              </li>
              <li>
                <Link
                  to="/accompagnement-administratif"
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  {copy.nav.adminSupport}
                </Link>
              </li>
              <li>
                <Link to="/a-propos" className="text-slate-400 hover:text-white transition-colors">
                  {copy.nav.about}
                </Link>
              </li>
              <li>
                <Link to="/faq" className="text-slate-400 hover:text-white transition-colors">
                  {copy.nav.faq}
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-slate-400 hover:text-white transition-colors">
                  {copy.nav.contact}
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-heading text-sm font-bold text-white mb-4">
              {copy.footer.legalTitle}
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  to="/mentions-legales"
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  {copy.footer.links.mentions}
                </Link>
              </li>
              <li>
                <Link
                  to="/confidentialite"
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  {copy.footer.links.privacy}
                </Link>
              </li>
              <li>
                <Link
                  to="/conditions-utilisation"
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  {copy.footer.links.terms}
                </Link>
              </li>
              <li>
                <Link
                  to="/avis-de-non-responsabilite"
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  {copy.footer.links.disclaimer}
                </Link>
              </li>
              <li className="pt-2">
                <a
                  href={OFFICIAL_LINKS.irccHome[lang]}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-slate-300 hover:text-white transition-colors"
                >
                  <span>{copy.footer.links.officialIrcc}</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={OFFICIAL_LINKS.ciccRegister[lang]}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-slate-300 hover:text-white transition-colors"
                >
                  <span>{copy.footer.links.ciccRegister}</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 space-y-4">
          <p className="text-xs text-slate-400 leading-relaxed max-w-4xl">
            {SHORT_FOOTER_DISCLOSURE[lang]}
          </p>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs text-slate-500">
            <p>{copy.footer.rights}</p>
            <p>immigreraucanada.net</p>
          </div>
        </div>
      </div>
    </footer>
  );
};
