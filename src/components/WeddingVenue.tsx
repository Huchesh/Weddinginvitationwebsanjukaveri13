import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ExternalLink, MapPin, Navigation } from 'lucide-react';
import type { LanguageCode, WeddingConfig } from '../types/wedding';
import type { UILabels } from '../config/i18n';
import { CornerFloralMotif, OrnamentalDivider } from './ornaments/KarnatakaMotifs';

interface WeddingVenueProps {
  config: WeddingConfig;
  labels: UILabels;
  language: LanguageCode;
}

export const WeddingVenue: React.FC<WeddingVenueProps> = ({
  config,
  labels,
  language,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const { venue } = config;

  const encodedQuery = encodeURIComponent(venue.googleMapsQuery);
  const openInMapsUrl =
    venue.googleMapsUrl || `https://www.google.com/maps/search/?api=1&query=${encodedQuery}`;
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodedQuery}`;
  const embedUrl = `https://maps.google.com/maps?q=${encodedQuery}&t=&z=13&ie=UTF8&iwloc=&output=embed`;

  return (
    <section id="venue" className="py-8 sm:py-12 px-3 sm:px-6">
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.65 }}
        className="relative max-w-4xl mx-auto rounded-2xl cream-card-surface invitation-double-border px-5 sm:px-10 py-8 sm:py-10 overflow-hidden"
      >
        <CornerFloralMotif position="tl" className="w-10 h-10 absolute top-2 left-2 opacity-75" />
        <CornerFloralMotif position="tr" className="w-10 h-10 absolute top-2 right-2 opacity-75" />
        <CornerFloralMotif position="bl" className="w-10 h-10 absolute bottom-2 left-2 opacity-75" />
        <CornerFloralMotif position="br" className="w-10 h-10 absolute bottom-2 right-2 opacity-75" />

        <div className="text-center">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#F8F0E5] border border-[#B58A45] text-[#8C2637] mb-3">
            <MapPin className="w-6 h-6" />
          </div>
          <h2 className="font-kn-heading text-2xl sm:text-3xl font-bold text-[#8C2637]">
            {labels.venue.sectionTitle}
          </h2>
          <p className="font-en-heading text-base sm:text-lg italic text-[#651C2B]">
            {language === 'kn' ? 'Wedding Venue' : 'ಮದುವೆಯ ಸ್ಥಳ'}
          </p>
        </div>

        <OrnamentalDivider className="my-5" />

        {/* Venue Address Card */}
        <div className="rounded-xl bg-[#F8F0E5] border-2 border-[#B64C55]/45 p-5 sm:p-7 text-center">
          <h3 className="font-kn-heading text-xl sm:text-2xl font-extrabold text-[#8C2637]">
            {venue.nameKn}
          </h3>
          <p className="font-en-heading text-lg sm:text-xl font-semibold text-[#651C2B] mt-1">
            {venue.nameEn}
          </p>

          <div className="mt-3 space-y-0.5 text-sm sm:text-base font-kn-body text-[#4A302C]">
            {venue.addressLinesKn.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>

          <div className="mt-2 space-y-0.5 text-xs sm:text-sm font-en-body text-[#4A302C]/85">
            {venue.addressLinesEn.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#8C2637] text-[#FFF8F0] border border-[#B58A45] text-sm font-semibold hover:bg-[#651C2B] transition-colors shadow-sm"
            >
              <Navigation className="w-4 h-4" />
              <span>{labels.venue.directionsBtn}</span>
            </a>
            <a
              href={openInMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#FFF8F0] text-[#8C2637] border border-[#B64C55] text-sm font-semibold hover:bg-[#F8F0E5] transition-colors"
            >
              <ExternalLink className="w-4 h-4" />
              <span>{labels.venue.openMapsBtn}</span>
            </a>
          </div>
        </div>

        {/* Interactive Map Embed */}
        <div className="mt-6 rounded-xl overflow-hidden border-2 border-[#B58A45]/50 shadow-inner bg-[#F8F0E5]">
          <iframe
            title={labels.venue.mapTitle}
            src={embedUrl}
            className="w-full h-64 sm:h-80 border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </motion.div>
    </section>
  );
};
