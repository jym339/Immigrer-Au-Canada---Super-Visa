import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, ChevronDown } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { useLanguage } from '../context/LanguageContext';
import { UI_COPY } from '../data/uiCopy';
import { SERVICES_DATA } from '../data/servicesData';

export const Header: React.FC = () => {
  const { lang, setLang } = useLanguage();
  const copy = UI_COPY[lang].nav;
  const location = useLocation();
  const navigate = useNavigate();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setServicesOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setServicesOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleHashLink = (e: React.MouseEvent, targetId: string) => {
    e.preventDefault();
    setMobileOpen(false);
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
      }, 120);
      return;
    }
    document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
  };

  const navLinkClass = (path: string) => {
    const isActive = path === '/' ? location.pathname === '/' : location.pathname === path;
    return `relative text-[13px] xl:text-sm font-medium transition-colors whitespace-nowrap shrink-0 py-1 ${
      isActive ? 'text-canada-red' : 'text-slate-700 hover:text-canada-red'
    }`;
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 lg:h-[72px] items-center justify-between gap-4 lg:gap-6">
          <Link to="/" className="shrink-0 focus-visible:outline-offset-4" aria-label="Immigrer Au Canada">
            <BrandLogo variant="dark" />
          </Link>

          <nav className="hidden lg:flex items-center gap-3.5 xl:gap-5" aria-label={lang === 'FR' ? 'Navigation principale' : 'Main navigation'}>
            <Link to="/" className={navLinkClass('/')}>
              {copy.home}
            </Link>

            <div className="relative" ref={dropdownRef}>
              <button
                type="button"
                aria-expanded={servicesOpen}
                aria-haspopup="menu"
                onClick={() => setServicesOpen((prev) => !prev)}
                className="inline-flex items-center gap-1 text-[13px] xl:text-sm font-medium text-slate-700 hover:text-canada-red transition-colors whitespace-nowrap shrink-0 py-1"
              >
                <span>{copy.services}</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-150 ${servicesOpen ? 'rotate-180' : ''}`}
                  aria-hidden="true"
                />
              </button>
              {servicesOpen && (
                <div
                  role="menu"
                  className="absolute left-0 top-full mt-2 w-72 bg-white border border-slate-200 rounded-xl shadow-lg py-2 z-50"
                >
                  <button
                    type="button"
                    role="menuitem"
                    onClick={(e) => {
                      setServicesOpen(false);
                      handleHashLink(e, 'services');
                    }}
                    className="w-full text-left px-4 py-2 text-xs font-semibold uppercase tracking-wider text-slate-500 hover:text-canada-red hover:bg-slate-50 transition-colors"
                  >
                    {copy.allServices}
                  </button>
                  <div className="my-1 border-t border-slate-100" />
                  {SERVICES_DATA.map((service) => (
                    <Link
                      key={service.slug}
                      to={service.path}
                      role="menuitem"
                      className={`block px-4 py-2 text-sm transition-colors ${
                        location.pathname === service.path
                          ? 'text-canada-red bg-red-50/70 font-semibold'
                          : 'text-slate-700 hover:text-canada-red hover:bg-slate-50'
                      }`}
                    >
                      {service.title[lang]}
                    </Link>
                  ))}
                  <div className="my-1 border-t border-slate-100" />
                  <Link
                    to="/accompagnement-administratif"
                    role="menuitem"
                    className="block px-4 py-2 text-sm font-medium text-slate-800 hover:text-canada-red hover:bg-slate-50 transition-colors"
                  >
                    {copy.adminSupport}
                  </Link>
                </div>
              )}
            </div>

            <Link to="/entree-express" className={navLinkClass('/entree-express')}>
              {copy.expressEntry}
            </Link>
            <a
              href="/#comment-ca-marche"
              onClick={(e) => handleHashLink(e, 'comment-ca-marche')}
              className="text-[13px] xl:text-sm font-medium text-slate-700 hover:text-canada-red transition-colors whitespace-nowrap shrink-0 py-1"
            >
              {copy.howItWorks}
            </a>
            <Link to="/a-propos" className={navLinkClass('/a-propos')}>
              {copy.about}
            </Link>
            <Link to="/faq" className={navLinkClass('/faq')}>
              {copy.faq}
            </Link>
            <Link to="/contact" className={navLinkClass('/contact')}>
              {copy.contact}
            </Link>
          </nav>

          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <div
              className="inline-flex items-center bg-slate-100 p-0.5 rounded-lg border border-slate-200"
              role="group"
              aria-label={lang === 'FR' ? 'Sélection de la langue' : 'Language selection'}
            >
              <button
                type="button"
                onClick={() => setLang('FR')}
                className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  lang === 'FR' ? 'bg-white text-canada-red shadow-xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                FR
              </button>
              <button
                type="button"
                onClick={() => setLang('EN')}
                className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  lang === 'EN' ? 'bg-white text-canada-red shadow-xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                EN
              </button>
            </div>

            <Link
              to="/contact"
              className="bg-canada-red hover:bg-canada-red-dark text-white text-[13px] xl:text-sm font-semibold px-4 py-2.5 rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              {copy.cta}
            </Link>
          </div>

          <div className="flex lg:hidden items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setLang(lang === 'FR' ? 'EN' : 'FR')}
              className="px-2.5 py-1.5 text-xs font-semibold text-slate-700 bg-slate-100 border border-slate-200 rounded-lg min-h-[40px] whitespace-nowrap shrink-0"
              aria-label={lang === 'FR' ? 'Switch to English' : 'Passer en français'}
            >
              {lang === 'FR' ? 'EN' : 'FR'}
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? copy.menuClose : copy.menuOpen}
              className="p-2 rounded-lg text-slate-700 hover:bg-slate-100 transition-colors min-h-[44px] min-w-[44px] inline-flex items-center justify-center"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-slate-200 max-h-[calc(100vh-4rem)] overflow-y-auto">
          <div className="px-5 py-5 space-y-4">
            <nav className="flex flex-col space-y-1" aria-label={lang === 'FR' ? 'Menu mobile' : 'Mobile menu'}>
              <Link to="/" className="py-2.5 text-base font-medium text-slate-900 hover:text-canada-red">
                {copy.home}
              </Link>
              <Link to="/entree-express" className="py-2.5 text-base font-semibold text-canada-red">
                {copy.expressEntry}
              </Link>

              <div className="py-2 border-y border-slate-100 space-y-1">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 pb-1">
                  {copy.services}
                </p>
                {SERVICES_DATA.map((service) => (
                  <Link
                    key={service.slug}
                    to={service.path}
                    className="block py-2 pl-2 text-sm text-slate-700 hover:text-canada-red"
                  >
                    {service.title[lang]}
                  </Link>
                ))}
                <Link
                  to="/accompagnement-administratif"
                  className="block py-2 pl-2 text-sm font-medium text-slate-800 hover:text-canada-red"
                >
                  {copy.adminSupport}
                </Link>
              </div>

              <a
                href="/#comment-ca-marche"
                onClick={(e) => handleHashLink(e, 'comment-ca-marche')}
                className="py-2.5 text-base font-medium text-slate-900 hover:text-canada-red"
              >
                {copy.howItWorks}
              </a>
              <Link to="/a-propos" className="py-2.5 text-base font-medium text-slate-900 hover:text-canada-red">
                {copy.about}
              </Link>
              <Link to="/faq" className="py-2.5 text-base font-medium text-slate-900 hover:text-canada-red">
                {copy.faq}
              </Link>
              <Link to="/contact" className="py-2.5 text-base font-medium text-slate-900 hover:text-canada-red">
                {copy.contact}
              </Link>
            </nav>

            <div className="pt-2">
              <Link
                to="/contact"
                className="w-full inline-flex items-center justify-center bg-canada-red hover:bg-canada-red-dark text-white font-semibold py-3 px-5 rounded-lg min-h-[44px]"
              >
                {copy.cta}
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
