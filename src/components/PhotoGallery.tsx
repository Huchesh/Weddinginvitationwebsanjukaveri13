import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Camera, ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { GalleryItem, LanguageCode, WeddingConfig } from '../types/wedding';
import type { UILabels } from '../config/i18n';
import {
  CornerFloralMotif,
  KalashaMotif,
  OrnamentalDivider,
  VivahaRitualMotif,
} from './ornaments/KarnatakaMotifs';

interface PhotoGalleryProps {
  config: WeddingConfig;
  labels: UILabels;
  language: LanguageCode;
}

type CategoryFilter = 'all' | GalleryItem['category'];

const PlaceholderArtwork: React.FC<{ item: GalleryItem; language: LanguageCode; tag: string }> = ({
  item,
  language,
  tag,
}) => (
  <div className="relative w-full h-full min-h-[240px] flex flex-col items-center justify-center p-6 text-center bg-gradient-to-b from-[#FFF8F0] via-[#F8F0E5] to-[#F3E5D5]">
    <CornerFloralMotif position="tl" className="w-8 h-8 absolute top-2 left-2 opacity-65" />
    <CornerFloralMotif position="tr" className="w-8 h-8 absolute top-2 right-2 opacity-65" />
    <CornerFloralMotif position="bl" className="w-8 h-8 absolute bottom-2 left-2 opacity-65" />
    <CornerFloralMotif position="br" className="w-8 h-8 absolute bottom-2 right-2 opacity-65" />

    {item.category === 'couple' || item.category === 'pre-wedding' ? (
      <VivahaRitualMotif className="w-24 h-16 opacity-85 mb-2" />
    ) : (
      <KalashaMotif className="w-12 h-14 opacity-85 mb-2" />
    )}

    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider bg-[#FFF8F0] border border-[#B58A45]/50 text-[#8C2637]">
      <Camera className="w-3 h-3" />
      {tag}
    </span>
    <p className="font-kn-heading text-base font-bold text-[#651C2B] mt-2">
      {language === 'kn' ? item.titleKn : item.titleEn}
    </p>
    <p className="font-kn-body text-xs text-[#4A302C]/80 mt-1 max-w-[220px]">
      {language === 'kn' ? item.captionKn : item.captionEn}
    </p>
  </div>
);

export const PhotoGallery: React.FC<PhotoGalleryProps> = ({
  config,
  labels,
  language,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const [filter, setFilter] = useState<CategoryFilter>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const items = config.gallery.items;
  const filteredItems =
    filter === 'all' ? items : items.filter((item) => item.category === filter);

  const categories: Array<{ id: CategoryFilter; label: string }> = [
    { id: 'all', label: labels.gallery.all },
    { id: 'couple', label: labels.gallery.couple },
    { id: 'engagement', label: labels.gallery.engagement },
    { id: 'pre-wedding', label: labels.gallery.preWedding },
    { id: 'family', label: labels.gallery.family },
  ];

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, filteredItems.length]);

  const activeItem =
    lightboxIndex !== null && filteredItems[lightboxIndex]
      ? filteredItems[lightboxIndex]
      : null;

  return (
    <section id="gallery" className="py-8 sm:py-12 px-3 sm:px-6">
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.65 }}
        className="max-w-4xl mx-auto rounded-2xl cream-card-surface invitation-double-border px-5 sm:px-10 py-8 sm:py-10"
      >
        <div className="text-center">
          <h2 className="font-kn-heading text-2xl sm:text-3xl font-bold text-[#8C2637]">
            {language === 'kn' ? config.gallery.headingKn : config.gallery.headingEn}
          </h2>
          <p className="font-en-heading text-base sm:text-lg italic text-[#651C2B] mt-0.5">
            {language === 'kn' ? config.gallery.headingEn : config.gallery.headingKn}
          </p>
          <p className="font-kn-body text-xs sm:text-sm text-[#4A302C]/80 mt-2 max-w-xl mx-auto">
            {language === 'kn' ? config.gallery.subtitleKn : config.gallery.subtitleEn}
          </p>
        </div>

        <OrnamentalDivider className="my-5" />

        {/* Category Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-6">
          {categories.map((cat) => {
            const active = filter === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  setFilter(cat.id);
                  setLightboxIndex(null);
                }}
                className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold border transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#8C2637] text-[#FFF8F0] border-[#B58A45]'
                    : 'bg-[#F8F0E5] text-[#651C2B] border-[#B64C55]/35 hover:border-[#8C2637]'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Responsive Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredItems.map((item, idx) => (
            <motion.button
              key={item.id}
              type="button"
              onClick={() => setLightboxIndex(idx)}
              whileHover={shouldReduceMotion ? undefined : { y: -3 }}
              className="group relative rounded-xl overflow-hidden border-2 border-[#B64C55]/40 hover:border-[#8C2637] bg-[#F8F0E5] text-left shadow-sm transition-all cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#8C2637]"
            >
              <div className="aspect-[4/3] w-full overflow-hidden">
                {item.imageUrl ? (
                  <img
                    src={item.imageUrl}
                    alt={language === 'kn' ? item.titleKn : item.titleEn}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                ) : (
                  <PlaceholderArtwork
                    item={item}
                    language={language}
                    tag={labels.gallery.placeholderTag}
                  />
                )}
              </div>

              {item.imageUrl && (
                <div className="p-3 bg-[#FFF8F0] border-t border-[#B58A45]/30">
                  <p className="font-kn-heading text-sm font-bold text-[#8C2637]">
                    {language === 'kn' ? item.titleKn : item.titleEn}
                  </p>
                  <p className="font-kn-body text-xs text-[#4A302C]/80 mt-0.5">
                    {language === 'kn' ? item.captionKn : item.captionEn}
                  </p>
                </div>
              )}
            </motion.button>
          ))}
        </div>
      </motion.div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeItem && lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#2C1418]/85 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setLightboxIndex(null)}
            role="dialog"
            aria-modal="true"
            aria-label={language === 'kn' ? activeItem.titleKn : activeItem.titleEn}
          >
            <motion.div
              initial={shouldReduceMotion ? false : { scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl rounded-2xl cream-card-surface border-2 border-[#B58A45] overflow-hidden shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label={labels.gallery.closeLightbox}
                className="absolute top-3 right-3 z-20 w-9 h-9 rounded-full bg-[#FFF8F0] border border-[#8C2637]/40 text-[#8C2637] flex items-center justify-center hover:bg-[#8C2637] hover:text-[#FFF8F0] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="aspect-[4/3] w-full bg-[#F8F0E5]">
                {activeItem.imageUrl ? (
                  <img
                    src={activeItem.imageUrl}
                    alt={language === 'kn' ? activeItem.titleKn : activeItem.titleEn}
                    className="w-full h-full object-contain"
                  />
                ) : (
                  <PlaceholderArtwork
                    item={activeItem}
                    language={language}
                    tag={labels.gallery.placeholderTag}
                  />
                )}
              </div>

              <div className="px-5 py-4 bg-[#FFF8F0] border-t border-[#B58A45]/35 flex items-center justify-between gap-4">
                <div>
                  <h3 className="font-kn-heading text-lg font-bold text-[#8C2637]">
                    {language === 'kn' ? activeItem.titleKn : activeItem.titleEn}
                  </h3>
                  <p className="font-kn-body text-xs sm:text-sm text-[#4A302C]">
                    {language === 'kn' ? activeItem.captionKn : activeItem.captionEn}
                  </p>
                </div>

                {filteredItems.length > 1 && (
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxIndex(
                          (lightboxIndex - 1 + filteredItems.length) %
                            filteredItems.length
                        )
                      }
                      aria-label="Previous photo"
                      className="w-9 h-9 rounded-full border border-[#B64C55] text-[#8C2637] flex items-center justify-center hover:bg-[#F8F0E5] cursor-pointer"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxIndex((lightboxIndex + 1) % filteredItems.length)
                      }
                      aria-label="Next photo"
                      className="w-9 h-9 rounded-full border border-[#B64C55] text-[#8C2637] flex items-center justify-center hover:bg-[#F8F0E5] cursor-pointer"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
