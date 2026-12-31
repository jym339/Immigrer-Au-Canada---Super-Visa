import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export const NotFoundPage: React.FC = () => {
  const { lang } = useLanguage();

  return (
    <section className="py-24 bg-white">
      <div className="max-w-xl mx-auto px-4 text-center space-y-5">
        <p className="font-heading text-sm font-bold text-canada-red tabular-nums">404</p>
        <h1 className="font-heading text-3xl sm:text-4xl font-extrabold text-slate-900">
          {lang === 'FR' ? 'Page introuvable' : 'Page not found'}
        </h1>
        <p className="text-base text-slate-600 leading-relaxed">
          {lang === 'FR'
            ? 'La page demandée n’existe pas ou a été déplacée. Vous pouvez revenir à l’accueil ou consulter nos démarches.'
            : 'The requested page does not exist or has been moved. You can return to the homepage or browse our pathways.'}
        </p>
        <div className="pt-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-semibold text-sm px-5 py-3 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>{lang === 'FR' ? 'Retour à l’accueil' : 'Back to home'}</span>
          </Link>
        </div>
      </div>
    </section>
  );
};
