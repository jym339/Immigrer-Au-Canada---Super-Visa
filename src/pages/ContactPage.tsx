import React from 'react';
import { ContactFormSection } from '../components/ContactFormSection';
import { useLanguage } from '../context/LanguageContext';

export const ContactPage: React.FC = () => {
  const { lang } = useLanguage();

  return (
    <div>
      <section className="bg-white border-b border-slate-200 py-12 sm:py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <p className="text-sm font-semibold text-canada-red">
            {lang === 'FR' ? 'Contact' : 'Contact'}
          </p>
          <h1 className="font-heading text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
            {lang === 'FR' ? 'Nous contacter' : 'Contact us'}
          </h1>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            {lang === 'FR'
              ? 'Notre équipe répond à distance en français et en anglais pour clarifier les tâches d’assistance administrative que nous pouvons effectuer et les limites de notre intervention.'
              : 'Our team responds remotely in French and English to clarify the administrative assistance tasks we can provide and the boundaries of our support.'}
          </p>
        </div>
      </section>

      <ContactFormSection compactHeader />
    </div>
  );
};
