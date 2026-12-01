import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Calendar, CalendarPlus, Clock, Sparkles } from 'lucide-react';
import type { LanguageCode, WeddingConfig } from '../types/wedding';
import type { UILabels } from '../config/i18n';
import {
  KalashaMotif,
  MangalaVadyaMotif,
  OrnamentalDivider,
} from './ornaments/KarnatakaMotifs';

interface WeddingDetailsProps {
  config: WeddingConfig;
  labels: UILabels;
  language: LanguageCode;
}

export const WeddingDetails: React.FC<WeddingDetailsProps> = ({
  config,
  labels,
  language,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const { weddingDateTime, ceremonies, venue } = config;

  // Build Google Calendar link from exact IST wedding date/time (13 Dec 2026 12:19 IST = 06:49 UTC)
  const startDate = new Date(weddingDateTime.isoDateTimeIST);
  const endDate = new Date(startDate.getTime() + 3 * 60 * 60 * 1000);
  const formatGCal = (d: Date) => d.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
  const gCalUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
    `${config.couple.groom.nameEn} & ${config.couple.bride.nameEn} Wedding (${config.couple.groom.nameKn} ♥ ${config.couple.bride.nameKn})`
  )}&dates=${formatGCal(startDate)}/${formatGCal(endDate)}&details=${encodeURIComponent(
    config.invitation.mainMessageEn
  )}&location=${encodeURIComponent(venue.googleMapsQuery)}`;

  return (
    <section id="ceremony" className="py-8 sm:py-12 px-3 sm:px-6">
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.65 }}
        className="max-w-4xl mx-auto rounded-2xl cream-card-surface invitation-double-border px-5 sm:px-10 py-8 sm:py-10"
      >
        <div className="text-center">
          <div className="flex items-center justify-center gap-4 mb-2">
            <MangalaVadyaMotif className="w-12 h-10 opacity-85" />
            <KalashaMotif className="w-10 h-12" />
            <MangalaVadyaMotif className="w-12 h-10 opacity-85" mirror />
          </div>

          <h2 className="font-kn-heading text-2xl sm:text-3xl font-bold text-[#8C2637]">
            {labels.ceremony.sectionTitle}
          </h2>
          <p className="font-en-heading text-base sm:text-lg italic text-[#651C2B] mt-0.5">
            {language === 'kn' ? 'The Auspicious Wedding Ceremony' : 'ಮದುವೆಯ ಶುಭ ಸಮಾರಂಭ'}
          </p>
        </div>

        <OrnamentalDivider className="my-5" />

        {/* Two Scalloped-Style Highlight Cards (Inspired by Image 1's two ornamental ovals) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-4">
          {/* Date Card */}
          <div className="relative rounded-2xl bg-[#F8F0E5] border-2 border-[#B64C55] p-6 text-center shadow-sm">
            <div className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#FFF8F0] border border-[#B58A45] text-[#8C2637] mb-3">
              <Calendar className="w-5 h-5" />
            </div>
            <p className="text-xs font-bold uppercase tracking-widest text-[#B58A45]">
              {labels.ceremony.dateLabel}
            </p>
            <p className="font-kn-heading text-lg font-bold text-[#651C2B] mt-1">
              {weddingDateTime.dayKn} ({weddingDateTime.dayEn})
            </p>
            <p className="font-kn-heading text-2xl sm:text-3xl font-extrabold text-[#8C2637] mt-1">
              {weddingDateTime.dateDisplayKn}
            </p>
            <p className="font-en-heading text-lg sm:text-xl font-semibold text-[#4A302C] mt-0.5">
              {weddingDateTime.dateDisplayEn}
            </p>
          </div>

          {/* Time & Muhurtha Card */}
          <div className="relative rounded-2xl bg-[#F8F0E5] border-2 border-[#B64C55] p-6 text-center shadow-sm">
            <div className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#FFF8F0] border border-[#B58A45] text-[#8C2637] mb-3">
              <Clock className="w-5 h-5" />
            </div>
            <p className="text-xs font-bold uppercase tracking-widest text-[#B58A45]">
              {labels.ceremony.timeLabel}
            </p>
            <p className="font-kn-heading text-lg font-bold text-[#651C2B] mt-1">
              {weddingDateTime.lagnaKn}
            </p>
            <p className="font-kn-heading text-2xl sm:text-3xl font-extrabold text-[#8C2637] mt-1">
              {weddingDateTime.timeDisplayKn}
            </p>
            <p className="font-en-heading text-lg sm:text-xl font-semibold text-[#4A302C] mt-0.5">
              {weddingDateTime.timeDisplayEn} · {weddingDateTime.lagnaEn}
            </p>
          </div>
        </div>

        {/* Panchanga Banner */}
        <div className="mt-5 rounded-xl bg-[#FFF8F0] border border-[#B58A45]/50 px-5 py-4 text-center">
          <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#B58A45]">
            <Sparkles className="w-3.5 h-3.5" />
            {labels.ceremony.muhurthaLabel}
          </p>
          <p className="font-kn-body text-sm sm:text-base font-medium text-[#651C2B] mt-1">
            {weddingDateTime.panchangaKn}
          </p>
          {language === 'en' && (
            <p className="font-en-body text-xs sm:text-sm text-[#4A302C]/80 mt-0.5">
              {weddingDateTime.panchangaEn}
            </p>
          )}
        </div>

        {/* Ceremony Schedule Cards */}
        <div className="mt-6 space-y-4">
          {ceremonies.map((event) => (
            <div
              key={event.id}
              className="rounded-xl bg-[#F8F0E5]/80 border border-[#B64C55]/35 p-5 sm:p-6 text-center"
            >
              <h3 className="font-kn-heading text-xl sm:text-2xl font-bold text-[#8C2637]">
                {language === 'kn' ? event.titleKn : event.titleEn}
              </h3>
              <p className="font-en-heading text-sm italic text-[#651C2B] mt-0.5">
                {language === 'kn' ? event.titleEn : event.titleKn}
              </p>
              <p className="font-kn-body text-sm text-[#4A302C] mt-2 leading-relaxed max-w-2xl mx-auto">
                {language === 'kn' ? event.descriptionKn : event.descriptionEn}
              </p>
              <div className="mt-3 text-xs sm:text-sm font-semibold text-[#8C2637]">
                {language === 'kn' ? event.dateKn : event.dateEn} ·{' '}
                {language === 'kn' ? event.timeKn : event.timeEn}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 text-center">
          <a
            href={gCalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#8C2637] text-[#FFF8F0] border border-[#B58A45] text-xs sm:text-sm font-semibold hover:bg-[#651C2B] transition-colors shadow-sm"
          >
            <CalendarPlus className="w-4 h-4" />
            <span>{labels.ceremony.addToCalendar}</span>
          </a>
        </div>
      </motion.div>
    </section>
  );
};
