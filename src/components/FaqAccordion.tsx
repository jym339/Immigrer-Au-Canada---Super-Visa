import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface AccordionEntry {
  id: string;
  question: { FR: string; EN: string };
  answer: { FR: string; EN: string };
}

interface FaqAccordionProps {
  items: AccordionEntry[];
  defaultOpenFirst?: boolean;
}

export const FaqAccordion: React.FC<FaqAccordionProps> = ({ items, defaultOpenFirst = false }) => {
  const { lang } = useLanguage();
  const [openId, setOpenId] = useState<string | null>(defaultOpenFirst && items[0] ? items[0].id : null);

  return (
    <div className="divide-y divide-slate-200 border-y border-slate-200">
      {items.map((item) => {
        const isOpen = openId === item.id;
        const panelId = `faq-panel-${item.id}`;
        const buttonId = `faq-button-${item.id}`;

        return (
          <div key={item.id} className="py-1">
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenId(isOpen ? null : item.id)}
                className="w-full py-5 flex items-center justify-between gap-6 text-left text-slate-900 hover:text-canada-red transition-colors min-h-[44px]"
              >
                <span className="font-heading text-base sm:text-lg font-semibold leading-snug">
                  {item.question[lang]}
                </span>
                <ChevronDown
                  className={`w-5 h-5 shrink-0 text-slate-400 transition-transform duration-200 ${
                    isOpen ? 'rotate-180 text-canada-red' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
            </h3>
            {isOpen && (
              <div
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                className="pb-5 pr-8 text-[15px] text-slate-600 leading-relaxed max-w-3xl"
              >
                {item.answer[lang]}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};
