import React from 'react';
import { useLocation } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import {
  buildWhatsAppUrl,
  DEFAULT_WHATSAPP_MESSAGES,
  ROUTE_WHATSAPP_MESSAGES,
} from '../data/siteConfig';

export const FloatingWhatsApp: React.FC = () => {
  const { pathname } = useLocation();
  const { lang } = useLanguage();

  const normalizedPath = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
  const message =
    ROUTE_WHATSAPP_MESSAGES[normalizedPath]?.[lang] ?? DEFAULT_WHATSAPP_MESSAGES[lang];
  const href = buildWhatsAppUrl(message);
  const label = lang === 'FR' ? 'Discuter sur WhatsApp' : 'Chat on WhatsApp';

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      title={label}
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 bg-[#16A34A] hover:bg-[#15803D] text-white font-semibold text-sm rounded-full px-4 py-3 shadow-lg transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0 min-h-[48px]"
    >
      <MessageCircle className="w-5 h-5 shrink-0" strokeWidth={2} aria-hidden="true" />
      <span className="hidden sm:inline whitespace-nowrap">WhatsApp</span>
    </a>
  );
};
