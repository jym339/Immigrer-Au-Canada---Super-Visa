import React, { useState, useMemo } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { FAQ_CATEGORIES, FAQ_ITEMS } from '../data/faqData';
import { FaqItem } from '../../types';
import { FaqAccordion } from '../components/FaqAccordion';
import { ContactFormSection } from '../components/ContactFormSection';

export const FaqPage: React.FC = () => {
  const { lang } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<'all' | FaqItem['category']>('all');

  const filteredItems = useMemo(() => {
    if (selectedCategory === 'all') return FAQ_ITEMS;
    return FAQ_ITEMS.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <div>
      <section className="bg-white border-b border-slate-200 py-14 sm:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <p className="text-sm font-semibold text-canada-red">
            {lang === 'FR' ? 'Centre d’information' : 'Information centre'}
          </p>
          <h1 className="font-heading text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
            {lang === 'FR' ? 'Questions fréquentes' : 'Frequently asked questions'}
          </h1>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            {lang === 'FR'
              ? 'Réponses claires et transparentes sur notre rôle, nos limites, Entrée express, le TEF et le TCF Canada, le Super Visa, les frais et la protection de vos renseignements.'
              : 'Clear, transparent answers about our role, limitations, Express Entry, TEF and TCF Canada, Super Visa, fees, and protection of your information.'}
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label={lang === 'FR' ? 'Catégories de questions' : 'Question categories'}
          >
            {FAQ_CATEGORIES.map((category) => {
              const isActive = selectedCategory === category.key;
              return (
                <button
                  key={category.key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(category.key)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[40px] ${
                    isActive
                      ? 'bg-slate-900 text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {category.label[lang]}
                </button>
              );
            })}
          </div>

          <FaqAccordion items={filteredItems} defaultOpenFirst />
        </div>
      </section>

      <ContactFormSection compactHeader />
    </div>
  );
};
