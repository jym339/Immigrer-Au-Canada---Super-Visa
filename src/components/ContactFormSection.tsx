import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  MessageCircle,
  Mail,
  Phone,
  Check,
  Copy,
  AlertCircle,
  ShieldAlert,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { UI_COPY } from '../data/uiCopy';
import {
  buildWhatsAppUrl,
  CONTACT_INFO,
  FORM_SUBJECT_OPTIONS,
} from '../data/siteConfig';
import { SHORT_FOOTER_DISCLOSURE } from '../data/legalData';

interface ContactFormSectionProps {
  defaultSubject?: string;
  compactHeader?: boolean;
}

export const ContactFormSection: React.FC<ContactFormSectionProps> = ({
  defaultSubject = 'entree-express-fr',
  compactHeader = false,
}) => {
  const { lang } = useLanguage();
  const copy = UI_COPY[lang].contact;

  const [firstName, setFirstName] = useState('');
  const [email, setEmail] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [country, setCountry] = useState('');
  const [subject, setSubject] = useState(defaultSubject);
  const [assistanceType, setAssistanceType] = useState('');
  const [message, setMessage] = useState('');
  const [acceptedScope, setAcceptedScope] = useState(false);
  const [acceptedPrivacy, setAcceptedPrivacy] = useState(false);

  const [error, setError] = useState<string | null>(null);
  const [preparedMessage, setPreparedMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const selectedSubjectLabel =
    FORM_SUBJECT_OPTIONS.find((opt) => opt.value === subject)?.label[lang] ?? subject;

  const buildComposedText = () => {
    if (lang === 'FR') {
      return [
        `Bonjour Immigrer Au Canada,`,
        ``,
        `Prénom : ${firstName.trim()}`,
        `Courriel : ${email.trim()}`,
        `WhatsApp : ${whatsapp.trim()}`,
        `Pays de résidence : ${country.trim()}`,
        `Sujet : ${selectedSubjectLabel}`,
        `Assistance administrative recherchée : ${assistanceType.trim()}`,
        ``,
        `Message :`,
        message.trim(),
        ``,
        `[Confirmé : information générale et assistance administrative uniquement, sans conseil personnalisé ni représentation auprès d’IRCC.]`,
      ].join('\n');
    }

    return [
      `Hello Immigrer Au Canada,`,
      ``,
      `First name: ${firstName.trim()}`,
      `Email: ${email.trim()}`,
      `WhatsApp: ${whatsapp.trim()}`,
      `Country of residence: ${country.trim()}`,
      `Subject: ${selectedSubjectLabel}`,
      `Administrative assistance sought: ${assistanceType.trim()}`,
      ``,
      `Message:`,
      message.trim(),
      ``,
      `[Confirmed: general information and administrative assistance only, with no personalized advice or IRCC representation.]`,
    ].join('\n');
  };

  const validate = () => {
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    if (
      !firstName.trim() ||
      !emailValid ||
      !whatsapp.trim() ||
      !country.trim() ||
      !subject ||
      !assistanceType.trim() ||
      !message.trim() ||
      !acceptedScope ||
      !acceptedPrivacy
    ) {
      setError(copy.validationError);
      return false;
    }
    setError(null);
    return true;
  };

  const handlePrepare = (channel: 'whatsapp' | 'email') => {
    if (!validate()) return;
    const text = buildComposedText();
    setPreparedMessage(text);
    setCopied(false);

    if (channel === 'whatsapp') {
      window.open(buildWhatsAppUrl(text), '_blank', 'noopener,noreferrer');
    } else {
      const mailSubject = `[Immigrer Au Canada] ${selectedSubjectLabel} — ${firstName.trim()}`;
      window.location.href = `mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(
        mailSubject
      )}&body=${encodeURIComponent(text)}`;
    }
  };

  const handleCopy = async () => {
    if (!preparedMessage) return;
    try {
      await navigator.clipboard.writeText(preparedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback ignored if clipboard unavailable
    }
  };

  const mailSubjectLine = `[Immigrer Au Canada] ${selectedSubjectLabel} — ${firstName.trim() || 'Contact'}`;
  const mailtoLink = preparedMessage
    ? `mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(
        mailSubjectLine
      )}&body=${encodeURIComponent(preparedMessage)}`
    : CONTACT_INFO.emailHref;

  return (
    <section id="contact" className="py-16 sm:py-24 bg-slate-50 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              {!compactHeader ? (
                <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                  {copy.title}
                </h2>
              ) : (
                <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                  {copy.title}
                </h2>
              )}
              <p className="text-[15px] sm:text-base text-slate-600 leading-relaxed">
                {copy.subtitle}
              </p>
              <p className="text-sm font-medium text-slate-700">{copy.remoteNote}</p>
            </div>

            <div className="space-y-3 border-y border-slate-200 py-6">
              <a
                href={buildWhatsAppUrl(
                  lang === 'FR'
                    ? 'Bonjour, je souhaite obtenir des renseignements sur vos services d’assistance administrative.'
                    : 'Hello, I would like information about your administrative assistance services.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 rounded-xl bg-white border border-slate-200 hover:border-canada-red transition-colors group"
              >
                <span className="w-10 h-10 rounded-lg bg-red-50 text-canada-red inline-flex items-center justify-center shrink-0">
                  <MessageCircle className="w-5 h-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <span className="block text-xs font-medium text-slate-500">
                    {copy.whatsappLabel}
                  </span>
                  <span className="block font-heading text-base font-bold text-slate-900 tabular-nums group-hover:text-canada-red transition-colors">
                    {CONTACT_INFO.whatsappDisplay}
                  </span>
                </div>
              </a>

              <a
                href={CONTACT_INFO.phoneHref}
                className="flex items-center gap-4 p-4 rounded-xl bg-white border border-slate-200 hover:border-canada-red transition-colors group"
              >
                <span className="w-10 h-10 rounded-lg bg-slate-100 text-slate-700 inline-flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <span className="block text-xs font-medium text-slate-500">
                    {copy.phoneLabel}
                  </span>
                  <span className="block font-heading text-base font-bold text-slate-900 tabular-nums group-hover:text-canada-red transition-colors">
                    {CONTACT_INFO.phoneDisplay}
                  </span>
                </div>
              </a>

              <a
                href={CONTACT_INFO.emailHref}
                className="flex items-center gap-4 p-4 rounded-xl bg-white border border-slate-200 hover:border-canada-red transition-colors group"
              >
                <span className="w-10 h-10 rounded-lg bg-slate-100 text-slate-700 inline-flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <span className="block text-xs font-medium text-slate-500">
                    {copy.emailLabel}
                  </span>
                  <span className="block font-heading text-sm sm:text-base font-bold text-slate-900 break-all group-hover:text-canada-red transition-colors">
                    {CONTACT_INFO.email}
                  </span>
                </div>
              </a>
            </div>

            <div className="flex items-start gap-3 p-4 rounded-xl bg-white border border-slate-200 text-xs text-slate-600 leading-relaxed">
              <ShieldAlert className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" aria-hidden="true" />
              <p>{copy.sensitiveWarning}</p>
            </div>
          </div>

          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8">
            <div className="mb-6">
              <h3 className="font-heading text-xl font-bold text-slate-900 mb-1.5">
                {copy.formTitle}
              </h3>
              <p className="text-sm text-slate-500 leading-relaxed">{copy.formHint}</p>
            </div>

            <form
              noValidate
              onSubmit={(e) => {
                e.preventDefault();
                handlePrepare('whatsapp');
              }}
              className="space-y-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-firstName"
                    className="block text-sm font-semibold text-slate-800 mb-1.5"
                  >
                    {copy.fields.firstName} *
                  </label>
                  <input
                    id="contact-firstName"
                    type="text"
                    required
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    placeholder={copy.fields.firstNamePlaceholder}
                    className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:border-canada-red focus:outline-none min-h-[44px]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-semibold text-slate-800 mb-1.5"
                  >
                    {copy.fields.email} *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={copy.fields.emailPlaceholder}
                    className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:border-canada-red focus:outline-none min-h-[44px]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-whatsapp"
                    className="block text-sm font-semibold text-slate-800 mb-1.5"
                  >
                    {copy.fields.whatsapp} *
                  </label>
                  <input
                    id="contact-whatsapp"
                    type="tel"
                    required
                    value={whatsapp}
                    onChange={(e) => setWhatsapp(e.target.value)}
                    placeholder={copy.fields.whatsappPlaceholder}
                    className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:border-canada-red focus:outline-none min-h-[44px]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-country"
                    className="block text-sm font-semibold text-slate-800 mb-1.5"
                  >
                    {copy.fields.country} *
                  </label>
                  <input
                    id="contact-country"
                    type="text"
                    required
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    placeholder={copy.fields.countryPlaceholder}
                    className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:border-canada-red focus:outline-none min-h-[44px]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-sm font-semibold text-slate-800 mb-1.5"
                  >
                    {copy.fields.subject} *
                  </label>
                  <select
                    id="contact-subject"
                    required
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:border-canada-red focus:outline-none min-h-[44px]"
                  >
                    {FORM_SUBJECT_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label[lang]}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-assistanceType"
                    className="block text-sm font-semibold text-slate-800 mb-1.5"
                  >
                    {copy.fields.assistanceType} *
                  </label>
                  <input
                    id="contact-assistanceType"
                    type="text"
                    required
                    value={assistanceType}
                    onChange={(e) => setAssistanceType(e.target.value)}
                    placeholder={copy.fields.assistanceTypePlaceholder}
                    className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:border-canada-red focus:outline-none min-h-[44px]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-semibold text-slate-800 mb-1.5"
                >
                  {copy.fields.message} *
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={copy.fields.messagePlaceholder}
                  className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:border-canada-red focus:outline-none resize-y"
                />
              </div>

              <div className="space-y-3 pt-1">
                <label className="flex items-start gap-3 text-xs sm:text-sm text-slate-700 leading-relaxed cursor-pointer">
                  <input
                    type="checkbox"
                    checked={acceptedScope}
                    onChange={(e) => setAcceptedScope(e.target.checked)}
                    className="mt-1 h-4 w-4 rounded border-slate-300 accent-canada-red shrink-0"
                  />
                  <span>{copy.acknowledgements.scope} *</span>
                </label>

                <label className="flex items-start gap-3 text-xs sm:text-sm text-slate-700 leading-relaxed cursor-pointer">
                  <input
                    type="checkbox"
                    checked={acceptedPrivacy}
                    onChange={(e) => setAcceptedPrivacy(e.target.checked)}
                    className="mt-1 h-4 w-4 rounded border-slate-300 accent-canada-red shrink-0"
                  />
                  <span>
                    {copy.acknowledgements.privacy.split(copy.privacyLinkLabel)[0]}
                    <Link
                      to="/confidentialite"
                      className="underline decoration-slate-400 underline-offset-2 hover:text-canada-red"
                    >
                      {copy.privacyLinkLabel}
                    </Link>
                    {copy.acknowledgements.privacy.split(copy.privacyLinkLabel)[1] ?? ''} *
                  </span>
                </label>
              </div>

              {error && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 p-3.5 rounded-lg bg-red-50 border border-red-200 text-sm text-red-800"
                >
                  <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" aria-hidden="true" />
                  <span>{error}</span>
                </div>
              )}

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <button
                  type="submit"
                  className="flex-1 inline-flex items-center justify-center gap-2 bg-canada-red hover:bg-canada-red-dark text-white font-semibold text-sm px-5 py-3 rounded-lg transition-colors min-h-[46px]"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{copy.sendWhatsapp}</span>
                </button>
                <button
                  type="button"
                  onClick={() => handlePrepare('email')}
                  className="flex-1 inline-flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-semibold text-sm px-5 py-3 rounded-lg transition-colors min-h-[46px]"
                >
                  <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{copy.sendEmail}</span>
                </button>
              </div>

              {preparedMessage && (
                <div className="mt-4 p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-sm font-semibold text-slate-900">
                      {copy.handoffTitle}
                    </p>
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 hover:text-canada-red"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>{copy.copied}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>{copy.copyMessage}</span>
                        </>
                      )}
                    </button>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">{copy.handoffBody}</p>
                  <div className="flex flex-wrap gap-3">
                    <a
                      href={buildWhatsAppUrl(preparedMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-semibold text-canada-red underline underline-offset-4"
                    >
                      {copy.sendWhatsapp}
                    </a>
                    <a
                      href={mailtoLink}
                      className="text-xs font-semibold text-slate-800 underline underline-offset-4"
                    >
                      {copy.sendEmail}
                    </a>
                  </div>
                </div>
              )}

              <p className="pt-4 border-t border-slate-100 text-xs text-slate-500 leading-relaxed">
                {SHORT_FOOTER_DISCLOSURE[lang]}
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
