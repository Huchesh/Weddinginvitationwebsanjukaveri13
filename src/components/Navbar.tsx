import React, { useState } from 'react';
import { Globe, Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import type { LanguageCode, WeddingConfig } from '../types/wedding';
import type { UILabels } from '../config/i18n';

interface NavbarProps {
  config: WeddingConfig;
  labels: UILabels;
  language: LanguageCode;
  onToggleLanguage: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  config,
  labels,
  language,
  onToggleLanguage,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { href: '#home', label: labels.nav.home },
    { href: '#ceremony', label: labels.nav.details },
    { href: '#families', label: labels.nav.families },
    { href: '#venue', label: labels.nav.venue },
    { href: '#gallery', label: labels.nav.gallery },
    { href: '#rsvp', label: labels.nav.rsvp },
  ];

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#B64C55]/25 bg-[#FFF8F0]/90 backdrop-blur-md">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-3">
        {/* Couple Monogram Brand */}
        <a
          href="#home"
          className="flex items-center gap-2 text-[#8C2637] hover:text-[#651C2B] transition-colors shrink-0"
        >
          <span className="inline-flex items-center justify-center w-8 h-8 rounded-full border border-[#B58A45] bg-[#F8F0E5] text-xs font-bold font-kn-heading text-[#8C2637]">
            ♥
          </span>
          <span className="font-kn-heading font-bold text-base sm:text-lg tracking-tight">
            {language === 'kn'
              ? `${config.couple.groom.nameKn} ♥ ${config.couple.bride.nameKn}`
              : `${config.couple.groom.nameEn} & ${config.couple.bride.nameEn}`}
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-5" aria-label="Primary Navigation">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#4A302C] hover:text-[#8C2637] transition-colors py-1 border-b-2 border-transparent hover:border-[#B58A45]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Actions: Language Toggle & Mobile Menu */}
        <div className="flex items-center gap-2">
          {config.template.allowLanguageToggle && (
            <button
              type="button"
              onClick={onToggleLanguage}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs sm:text-sm font-medium border border-[#B64C55]/40 bg-[#F8F0E5] text-[#651C2B] hover:border-[#8C2637] hover:bg-[#FFF8F0] transition-colors cursor-pointer"
              aria-label="Toggle language between Kannada and English"
            >
              <Globe className="w-3.5 h-3.5 text-[#8C2637]" />
              <span>{language === 'kn' ? 'EN' : 'ಕನ್ನಡ'}</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-full border border-[#B64C55]/35 bg-[#F8F0E5] text-[#651C2B] cursor-pointer"
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Compact Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden overflow-hidden border-t border-[#B64C55]/20 bg-[#FFF8F0]"
            aria-label="Mobile Navigation"
          >
            <div className="px-4 py-3 grid grid-cols-2 gap-2">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={handleLinkClick}
                  className="px-3 py-2.5 rounded-lg text-sm font-medium text-[#4A302C] hover:text-[#8C2637] hover:bg-[#F8F0E5] border border-[#B58A45]/25 text-center transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};
