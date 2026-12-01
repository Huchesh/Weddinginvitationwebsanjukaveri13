import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import type { LanguageCode, WeddingConfig } from '../types/wedding';
import type { UILabels } from '../config/i18n';
import {
  CornerFloralMotif,
  GaneshEmblem,
  KalashaMotif,
  OrnamentalDivider,
} from './ornaments/KarnatakaMotifs';

interface WeddingEnvelopeProps {
  config: WeddingConfig;
  labels: UILabels;
  language: LanguageCode;
  onToggleLanguage: () => void;
  onOpenComplete: () => void;
}

export const WeddingEnvelope: React.FC<WeddingEnvelopeProps> = ({
  config,
  labels,
  language,
  onToggleLanguage,
  onOpenComplete,
}) => {
  const [stage, setStage] = useState<'sealed' | 'opening' | 'emerging'>('sealed');
  const shouldReduceMotion = useReducedMotion();

  const handleOpen = () => {
    if (stage !== 'sealed') return;
    if (shouldReduceMotion) {
      onOpenComplete();
      return;
    }
    setStage('opening');
    window.setTimeout(() => {
      setStage('emerging');
    }, 580);
    window.setTimeout(() => {
      onOpenComplete();
    }, 1550);
  };

  const isOpening = stage === 'opening' || stage === 'emerging';
  const isEmerging = stage === 'emerging';

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.45 } }}
      className="fixed inset-0 z-50 flex flex-col items-center p-4 sm:p-6 ivory-paper-surface overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label={labels.envelope.title}
    >
      {/* Subtle Language Switcher in top-right */}
      {config.template.allowLanguageToggle && (
        <div className="absolute top-4 right-4 z-20">
          <button
            type="button"
            onClick={onToggleLanguage}
            className="px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium border border-[#B64C55]/40 bg-[#FFF8F0]/90 text-[#651C2B] hover:border-[#8C2637] transition-colors shadow-sm cursor-pointer"
          >
            {language === 'kn' ? 'English' : 'ಕನ್ನಡ'}
          </button>
        </div>
      )}

      <div className="my-auto w-full flex flex-col items-center pt-8 sm:pt-4">
        {/* Top Invocation */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-4 sm:mb-6"
        >
          <p className="font-kn-heading text-sm sm:text-base font-bold tracking-wide text-[#8C2637]">
            {config.invocations.envelopeTopKn}
          </p>
          {language === 'en' && (
            <p className="font-en-body text-xs text-[#651C2B]/80 mt-0.5">
              {config.invocations.envelopeTopEn}
            </p>
          )}
        </motion.div>

        {/* Traditional Cream & Red Envelope */}
        <div className="relative w-full max-w-[440px] perspective-[1200px]">
        <motion.div
          animate={
            isEmerging
              ? { y: 24, opacity: 0.25, scale: 0.96 }
              : { y: 0, opacity: 1, scale: 1 }
          }
          transition={{ duration: 0.65, ease: 'easeInOut' }}
          className="relative rounded-2xl bg-[#FFF8F0] border-2 border-[#B64C55] shadow-[0_24px_56px_-18px_rgba(101,28,43,0.38)] overflow-visible"
        >
          {/* Inner emerging card preview */}
          <motion.div
            initial={{ y: 12, opacity: 0, scale: 0.94 }}
            animate={
              isEmerging
                ? { y: -90, opacity: 1, scale: 1.03 }
                : isOpening
                  ? { y: -22, opacity: 0.95, scale: 0.97 }
                  : { y: 12, opacity: 0, scale: 0.94 }
            }
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute inset-x-4 top-4 z-20 rounded-xl cream-card-surface border-2 border-[#8C2637] p-5 text-center shadow-xl"
          >
            <p className="font-kn-heading text-xs font-semibold text-[#8C2637]">
              {config.invocations.mainCardInvocationKn}
            </p>
            <p className="font-kn-heading text-2xl sm:text-3xl font-bold text-[#651C2B] mt-2">
              {config.couple.groom.nameKn}{' '}
              <span className="text-[#B64C55]">♥</span>{' '}
              {config.couple.bride.nameKn}
            </p>
            <p className="font-en-heading text-sm text-[#4A302C] mt-1">
              {config.weddingDateTime.dateDisplayEn} · {config.weddingDateTime.timeDisplayEn}
            </p>
          </motion.div>

          {/* Animated Top Envelope Flap */}
          <motion.div
            style={{ transformOrigin: 'top center', transformStyle: 'preserve-3d' }}
            animate={isOpening ? { rotateX: 165, opacity: 0.85 } : { rotateX: 0, opacity: 1 }}
            transition={{ duration: 0.65, ease: [0.4, 0, 0.2, 1] }}
            className="relative z-30 h-28 sm:h-32 w-full"
          >
            <svg
              viewBox="0 0 440 130"
              className="w-full h-full drop-shadow-sm"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                d="M2 2 H438 L220 122 Z"
                fill="#F8F0E5"
                stroke="#B64C55"
                strokeWidth="2.5"
              />
              <path
                d="M16 10 H424 L220 112 Z"
                fill="none"
                stroke="#B58A45"
                strokeWidth="1.2"
                strokeDasharray="4 3"
              />
            </svg>

            {/* Traditional Red Wax Seal on Flap Tip */}
            <motion.div
              animate={isOpening ? { scale: 0.75, opacity: 0 } : { scale: 1, opacity: 1 }}
              transition={{ duration: 0.3 }}
              className="absolute left-1/2 -bottom-6 -translate-x-1/2 w-16 h-16 rounded-full bg-gradient-to-br from-[#B64C55] via-[#8C2637] to-[#651C2B] border-2 border-[#B58A45] shadow-lg flex flex-col items-center justify-center text-[#FFF8F0]"
            >
              <span className="font-kn-heading text-xs font-bold leading-tight">
                {config.couple.hashtagOrMonogram || 'ಶುಭ'}
              </span>
              <span className="text-[9px] tracking-widest uppercase text-[#F8F0E5]/85">
                ಶುಭ ಲಗ್ನ
              </span>
            </motion.div>
          </motion.div>

          {/* Envelope Front Body */}
          <div className="relative px-5 sm:px-8 pt-10 pb-8 text-center">
            <CornerFloralMotif position="tl" className="w-10 h-10 absolute top-2 left-2 opacity-80" />
            <CornerFloralMotif position="tr" className="w-10 h-10 absolute top-2 right-2 opacity-80" />
            <CornerFloralMotif position="bl" className="w-10 h-10 absolute bottom-2 left-2 opacity-80" />
            <CornerFloralMotif position="br" className="w-10 h-10 absolute bottom-2 right-2 opacity-80" />

            {/* Ganesh & Kalasha header */}
            <div className="flex items-center justify-center gap-4 mb-2">
              <KalashaMotif className="w-9 h-11 opacity-85" />
              <GaneshEmblem className="w-14 h-14" />
              <KalashaMotif className="w-9 h-11 opacity-85" />
            </div>

            <h1 className="font-kn-heading text-2xl sm:text-3xl font-bold text-[#8C2637] mt-1">
              ಮದುವೆಯ ಆಮಂತ್ರಣ
            </h1>
            <p className="font-en-heading text-lg sm:text-xl italic text-[#651C2B] tracking-wide mt-0.5">
              Wedding Invitation
            </p>

            <OrnamentalDivider className="my-3" />

            <p className="font-kn-heading text-xl sm:text-2xl font-bold text-[#4A302C]">
              {config.couple.groom.nameKn}{' '}
              <span className="text-[#B64C55] mx-1">♥</span>{' '}
              {config.couple.bride.nameKn}
            </p>
            <p className="font-en-heading text-base text-[#651C2B] mt-0.5">
              {config.couple.groom.nameEn} &amp; {config.couple.bride.nameEn}
            </p>

            <p className="font-kn-body text-xs sm:text-sm text-[#4A302C]/85 mt-2">
              {config.weddingDateTime.dayKn}, {config.weddingDateTime.dateDisplayKn} ·{' '}
              {config.weddingDateTime.timeDisplayKn}
            </p>

            {/* Primary Open Invitation CTA */}
            <div className="mt-6">
              <motion.button
                type="button"
                onClick={handleOpen}
                disabled={isOpening}
                whileHover={shouldReduceMotion ? undefined : { scale: 1.03 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
                className="group relative inline-flex flex-col items-center justify-center w-full sm:w-auto min-w-[230px] px-7 py-3.5 rounded-full bg-gradient-to-r from-[#8C2637] via-[#B64C55] to-[#8C2637] text-[#FFF8F0] border border-[#B58A45] shadow-[0_10px_24px_-8px_rgba(140,38,55,0.65)] hover:shadow-[0_14px_30px_-8px_rgba(140,38,55,0.8)] transition-all cursor-pointer disabled:opacity-70"
              >
                <span className="flex items-center gap-2 font-kn-heading text-base sm:text-lg font-bold">
                  <Sparkles className="w-4 h-4 text-[#F8F0E5]" />
                  {labels.envelope.openButton}
                </span>
                <span className="font-en-body text-[11px] tracking-wider uppercase text-[#F8F0E5]/90">
                  {labels.envelope.openButtonSub}
                </span>
              </motion.button>
              <p className="mt-2.5 text-xs text-[#4A302C]/70 font-kn-body">
                {labels.envelope.tapHint}
              </p>
            </div>
          </div>
        </motion.div>
        </div>
      </div>
    </motion.div>
  );
};
