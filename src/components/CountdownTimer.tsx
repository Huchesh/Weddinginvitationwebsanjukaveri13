import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import type { LanguageCode, WeddingConfig } from '../types/wedding';
import type { UILabels } from '../config/i18n';
import { OrnamentalDivider } from './ornaments/KarnatakaMotifs';

interface CountdownTimerProps {
  config: WeddingConfig;
  labels: UILabels;
  language: LanguageCode;
}

interface TimeRemaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPast: boolean;
}

function calculateRemaining(targetIsoIST: string): TimeRemaining {
  const targetMs = new Date(targetIsoIST).getTime();
  const nowMs = Date.now();
  const diff = targetMs - nowMs;

  if (Number.isNaN(targetMs) || diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true };
  }

  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return { days, hours, minutes, seconds, isPast: false };
}

export const CountdownTimer: React.FC<CountdownTimerProps> = ({
  config,
  labels,
  language,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const [remaining, setRemaining] = useState<TimeRemaining>(() =>
    calculateRemaining(config.weddingDateTime.isoDateTimeIST)
  );

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setRemaining(calculateRemaining(config.weddingDateTime.isoDateTimeIST));
    }, 1000);

    return () => window.clearInterval(intervalId);
  }, [config.weddingDateTime.isoDateTimeIST]);

  const blocks = [
    {
      value: remaining.days,
      kn: 'ದಿನಗಳು',
      en: 'Days',
    },
    {
      value: remaining.hours,
      kn: 'ಗಂಟೆಗಳು',
      en: 'Hours',
    },
    {
      value: remaining.minutes,
      kn: 'ನಿಮಿಷಗಳು',
      en: 'Minutes',
    },
    {
      value: remaining.seconds,
      kn: 'ಸೆಕೆಂಡುಗಳು',
      en: 'Seconds',
    },
  ];

  return (
    <section aria-label="Wedding Countdown" className="py-8 sm:py-12 px-3 sm:px-6">
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.6 }}
        className="max-w-4xl mx-auto rounded-2xl cream-card-surface border border-[#B64C55]/45 shadow-[0_14px_32px_-16px_rgba(101,28,43,0.22)] px-5 sm:px-10 py-8 text-center"
      >
        <p className="font-kn-heading text-2xl sm:text-3xl font-bold text-[#8C2637]">
          {labels.countdown.heading}
        </p>
        <p className="font-en-heading text-sm sm:text-base italic text-[#651C2B]/85 mt-1">
          {labels.countdown.subheading}
        </p>

        <OrnamentalDivider className="my-4" />

        {remaining.isPast ? (
          <div className="py-5 px-4 rounded-xl bg-[#F8F0E5] border border-[#B58A45]/50">
            <p className="font-kn-heading text-xl sm:text-2xl font-bold text-[#8C2637]">
              {labels.countdown.completedTitle}
            </p>
            <p className="font-en-heading text-base sm:text-lg text-[#4A302C] mt-1">
              {labels.countdown.completedSub}
            </p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-5 max-w-2xl mx-auto mt-5">
              {blocks.map((item) => (
                <div
                  key={item.en}
                  className="relative rounded-xl bg-[#F8F0E5] border-2 border-[#B64C55]/45 px-3 py-4 sm:py-5 shadow-inner"
                >
                  <span className="absolute top-1.5 right-2 w-2 h-2 rounded-full bg-[#B58A45]/60" />
                  <span className="absolute bottom-1.5 left-2 w-2 h-2 rounded-full bg-[#B58A45]/60" />
                  <div className="font-en-heading text-3xl sm:text-5xl font-bold text-[#8C2637] tabular-nums leading-none">
                    {String(item.value).padStart(2, '0')}
                  </div>
                  <div className="font-kn-heading text-sm sm:text-base font-bold text-[#651C2B] mt-2">
                    {language === 'kn' ? item.kn : item.en}
                  </div>
                  <div className="font-en-body text-[11px] uppercase tracking-wider text-[#4A302C]/75">
                    {language === 'kn' ? item.en : item.kn}
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-4 text-xs text-[#4A302C]/75 font-kn-body">
              {labels.countdown.istNote} · {config.weddingDateTime.dateDisplayEn},{' '}
              {config.weddingDateTime.timeDisplayEn}
            </p>
          </>
        )}
      </motion.div>
    </section>
  );
};
