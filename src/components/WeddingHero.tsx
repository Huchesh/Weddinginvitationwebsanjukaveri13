import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Calendar, Share2 } from 'lucide-react';
import type { LanguageCode, WeddingConfig } from '../types/wedding';
import type { UILabels } from '../config/i18n';
import {
  CornerFloralMotif,
  FloralGarlandStrip,
  GaneshEmblem,
  KalashaMotif,
  MangalaVadyaMotif,
  OrnamentalDivider,
  VivahaRitualMotif,
} from './ornaments/KarnatakaMotifs';

interface WeddingHeroProps {
  config: WeddingConfig;
  labels: UILabels;
  language: LanguageCode;
}

export const WeddingHero: React.FC<WeddingHeroProps> = ({ config, labels, language }) => {
  const shouldReduceMotion = useReducedMotion();
  const { groom, bride } = config.couple;

  const shareUrl = typeof window !== 'undefined' ? window.location.href : '';
  const shareText =
    language === 'kn' ? config.seo.shareMessageKn : config.seo.shareMessageEn;
  const whatsappShareHref = `https://wa.me/?text=${encodeURIComponent(
    `${shareText}${shareUrl ? `\n${shareUrl}` : ''}`
  )}`;

  return (
    <section id="home" className="pt-6 pb-10 sm:pt-10 sm:pb-14 px-3 sm:px-6">
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="relative max-w-4xl mx-auto rounded-2xl cream-card-surface invitation-double-border overflow-hidden"
      >
        {/* Top Floral Garland */}
        <FloralGarlandStrip className="w-full h-6 opacity-85" />

        {/* Corner Filigrees */}
        <CornerFloralMotif
          position="tl"
          className="w-12 h-12 sm:w-16 sm:h-16 absolute top-3 left-3 opacity-85"
        />
        <CornerFloralMotif
          position="tr"
          className="w-12 h-12 sm:w-16 sm:h-16 absolute top-3 right-3 opacity-85"
        />
        <CornerFloralMotif
          position="bl"
          className="w-12 h-12 sm:w-16 sm:h-16 absolute bottom-3 left-3 opacity-85"
        />
        <CornerFloralMotif
          position="br"
          className="w-12 h-12 sm:w-16 sm:h-16 absolute bottom-3 right-3 opacity-85"
        />

        <div className="relative z-10 px-5 sm:px-12 py-8 sm:py-12 text-center">
          {/* Auspicious Ganesh & Card Invocations */}
          <div className="flex flex-col items-center">
            <p className="font-kn-heading text-xs sm:text-sm font-bold text-[#8C2637] tracking-wide">
              {config.invocations.envelopeTopKn}
            </p>
            <div className="my-3 flex items-center justify-center gap-4 sm:gap-8">
              <KalashaMotif className="w-9 h-11 sm:w-11 sm:h-14 opacity-90" />
              <GaneshEmblem className="w-16 h-16 sm:w-20 sm:h-20" />
              <KalashaMotif className="w-9 h-11 sm:w-11 sm:h-14 opacity-90" />
            </div>
            <p className="font-kn-heading text-base sm:text-lg font-bold text-[#8C2637]">
              {config.invocations.mainCardInvocationKn}
            </p>
            <p className="font-kn-heading text-xs sm:text-sm font-semibold text-[#B64C55] mt-0.5">
              {config.invocations.venueCardInvocationKn}
            </p>
            {language === 'en' && (
              <p className="font-en-body text-xs text-[#4A302C]/80 mt-1">
                {config.invocations.mainCardInvocationEn} · {config.invocations.venueCardInvocationEn}
              </p>
            )}
          </div>

          <OrnamentalDivider className="my-5" />

          {/* Greeting & Preamble from the Printed Card */}
          <div className="max-w-2xl mx-auto text-center space-y-2">
            <p className="font-kn-heading text-base sm:text-lg font-bold text-[#8C2637] text-left sm:text-center">
              {config.invitation.greetingKn}
            </p>
            <p className="font-kn-body text-sm sm:text-base leading-relaxed text-[#4A302C]">
              {config.invitation.preambleKn}
            </p>
            {language === 'en' && (
              <p className="font-en-body italic text-sm text-[#4A302C]/85 pt-1">
                {config.invitation.preambleEn}
              </p>
            )}
          </div>

          {/* Groom Section */}
          <div className="mt-7 sm:mt-9">
            <p className="font-kn-body text-xs sm:text-sm text-[#651C2B] leading-relaxed">
              ({groom.parentageLineKn})
            </p>
            {language === 'en' && (
              <p className="font-en-body text-xs text-[#4A302C]/80 mt-0.5">
                {groom.parentageLineEn}
              </p>
            )}

            <div className="mt-3 inline-flex flex-wrap items-baseline justify-center gap-x-2.5 gap-y-1">
              <span className="font-kn-heading text-lg sm:text-2xl font-semibold text-[#8C2637]">
                {groom.honorificKn}
              </span>
              <h1 className="font-kn-heading text-4xl sm:text-6xl font-extrabold text-[#8C2637] tracking-tight">
                {groom.nameKn}
              </h1>
              {groom.qualifications && (
                <span className="font-en-body text-xs sm:text-sm font-semibold px-2.5 py-0.5 rounded-full bg-[#F8F0E5] border border-[#B58A45]/60 text-[#651C2B]">
                  {groom.qualifications}
                </span>
              )}
            </div>
            {language === 'en' && (
              <p className="font-en-heading text-2xl sm:text-3xl font-semibold text-[#651C2B] mt-1">
                {groom.nameEn}{' '}
                {groom.qualifications && (
                  <span className="text-sm font-normal text-[#4A302C]">
                    ({groom.qualifications})
                  </span>
                )}
              </p>
            )}
          </div>

          {/* Traditional Ritual Symbols Row + Heart (mirroring Image 2) */}
          <div className="my-5 sm:my-7 flex items-center justify-center gap-4 sm:gap-10">
            <VivahaRitualMotif className="hidden sm:block w-28 h-20 opacity-90" />
            <motion.div
              animate={shouldReduceMotion ? undefined : { scale: [1, 1.08, 1] }}
              transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
              className="flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#F8F0E5] border-2 border-[#B64C55] shadow-inner"
            >
              <span className="text-2xl sm:text-3xl text-[#8C2637]" aria-label="weds">
                ♥
              </span>
            </motion.div>
            <KalashaMotif className="hidden sm:block w-14 h-16 opacity-90" />
          </div>

          {/* Bride Section */}
          <div>
            <div className="inline-flex flex-wrap items-baseline justify-center gap-x-2.5 gap-y-1">
              <span className="font-kn-heading text-base sm:text-xl font-semibold text-[#8C2637]">
                {bride.honorificKn}
              </span>
              <h2 className="font-kn-heading text-4xl sm:text-6xl font-extrabold text-[#8C2637] tracking-tight">
                {bride.nameKn}
              </h2>
              {bride.qualifications && (
                <span className="font-en-body text-xs sm:text-sm font-semibold px-2.5 py-0.5 rounded-full bg-[#F8F0E5] border border-[#B58A45]/60 text-[#651C2B]">
                  {bride.qualifications}
                </span>
              )}
            </div>
            {language === 'en' && (
              <p className="font-en-heading text-2xl sm:text-3xl font-semibold text-[#651C2B] mt-1">
                {bride.nameEn}{' '}
                {bride.qualifications && (
                  <span className="text-sm font-normal text-[#4A302C]">
                    ({bride.qualifications})
                  </span>
                )}
              </p>
            )}

            <p className="font-kn-body text-xs sm:text-sm text-[#651C2B] leading-relaxed mt-3 max-w-xl mx-auto">
              ({bride.parentageLineKn})
            </p>
            {language === 'en' && (
              <p className="font-en-body text-xs text-[#4A302C]/80 mt-0.5 max-w-xl mx-auto">
                {bride.parentageLineEn}
              </p>
            )}
          </div>

          <OrnamentalDivider className="my-6" />

          {/* Main Invitation Message */}
          <div className="max-w-2xl mx-auto">
            <h3 className="font-kn-heading text-lg sm:text-xl font-bold text-[#8C2637] mb-3">
              {language === 'kn'
                ? config.invitation.mainHeadingKn
                : config.invitation.mainHeadingEn}
            </h3>
            <p className="font-kn-body text-sm sm:text-base leading-[1.9] text-[#4A302C] bg-[#F8F0E5]/70 border border-[#B58A45]/35 rounded-xl px-4 sm:px-6 py-4">
              {config.invitation.mainMessageKn}
            </p>
            <p className="font-en-body italic text-xs sm:text-sm leading-relaxed text-[#4A302C]/85 mt-3">
              {config.invitation.mainMessageEn}
            </p>
          </div>

          {/* Bottom Mangala Vadya & Ritual Row (matching Image 2) */}
          <div className="mt-6 flex items-center justify-center gap-4 sm:gap-10">
            <MangalaVadyaMotif className="w-16 h-12 sm:w-20 sm:h-16 opacity-90" />
            <VivahaRitualMotif className="w-24 h-16 sm:w-28 sm:h-20 opacity-95" />
            <MangalaVadyaMotif className="w-16 h-12 sm:w-20 sm:h-16 opacity-90" mirror />
          </div>

          {/* Quick Save-the-Date & Share Bar */}
          <div className="mt-7 pt-5 border-t border-[#B58A45]/35 flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href="#ceremony"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#F8F0E5] border border-[#8C2637]/40 text-[#8C2637] text-xs sm:text-sm font-semibold hover:bg-[#8C2637] hover:text-[#FFF8F0] transition-colors"
            >
              <Calendar className="w-4 h-4" />
              <span>
                {language === 'kn'
                  ? `${config.weddingDateTime.dayKn}, ${config.weddingDateTime.dateDisplayKn} · ${config.weddingDateTime.timeDisplayKn}`
                  : `${config.weddingDateTime.dayEn}, ${config.weddingDateTime.dateDisplayEn} · ${config.weddingDateTime.timeDisplayEn}`}
              </span>
            </a>

            <a
              href={whatsappShareHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#8C2637] text-[#FFF8F0] border border-[#B58A45] text-xs sm:text-sm font-semibold hover:bg-[#651C2B] transition-colors shadow-sm"
            >
              <Share2 className="w-4 h-4" />
              <span>{labels.hero.shareWhatsapp}</span>
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
};
