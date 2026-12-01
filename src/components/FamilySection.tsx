import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { HeartHandshake, Users } from 'lucide-react';
import type { FamilyMember, LanguageCode, WeddingConfig } from '../types/wedding';
import type { UILabels } from '../config/i18n';
import {
  CornerFloralMotif,
  KalashaMotif,
  OrnamentalDivider,
} from './ornaments/KarnatakaMotifs';

interface FamilySectionProps {
  config: WeddingConfig;
  labels: UILabels;
  language: LanguageCode;
}

const MemberLine: React.FC<{ member: FamilyMember; language: LanguageCode }> = ({
  member,
  language,
}) => (
  <li className="py-1.5 border-b border-[#B58A45]/20 last:border-b-0">
    <p className="font-kn-heading text-sm sm:text-base font-semibold text-[#651C2B] leading-snug">
      {member.nameKn}
    </p>
    {language === 'en' && member.nameEn && (
      <p className="font-en-body text-xs text-[#4A302C]/85">{member.nameEn}</p>
    )}
    {member.roleOrTitle && (
      <p className="font-en-body text-[11px] font-medium text-[#8C2637]/90 mt-0.5">
        {member.roleOrTitle}
      </p>
    )}
  </li>
);

export const FamilySection: React.FC<FamilySectionProps> = ({
  config,
  labels,
  language,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const { families, couple } = config;

  return (
    <section id="families" className="py-8 sm:py-12 px-3 sm:px-6">
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.65 }}
        className="relative max-w-4xl mx-auto rounded-2xl cream-card-surface invitation-double-border px-5 sm:px-10 py-8 sm:py-10 overflow-hidden"
      >
        <CornerFloralMotif position="tl" className="w-10 h-10 absolute top-2 left-2 opacity-75" />
        <CornerFloralMotif position="tr" className="w-10 h-10 absolute top-2 right-2 opacity-75" />
        <CornerFloralMotif position="bl" className="w-10 h-10 absolute bottom-2 left-2 opacity-75" />
        <CornerFloralMotif position="br" className="w-10 h-10 absolute bottom-2 right-2 opacity-75" />

        {/* Section Header */}
        <div className="text-center">
          <p className="font-kn-heading text-xs sm:text-sm font-bold text-[#B64C55]">
            {config.invocations.venueCardInvocationKn}
          </p>
          <h2 className="font-kn-heading text-2xl sm:text-3xl font-bold text-[#8C2637] mt-1">
            {labels.families.sectionTitle}
          </h2>
          <p className="font-en-heading text-base sm:text-lg italic text-[#651C2B]">
            {labels.families.sectionSubtitle}
          </p>
        </div>

        <OrnamentalDivider className="my-5" />

        {/* Groom & Bride Parents Side-by-Side */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          <div className="rounded-xl bg-[#F8F0E5] border border-[#B64C55]/40 p-5 text-center">
            <span className="inline-block px-3 py-0.5 rounded-full bg-[#FFF8F0] border border-[#B58A45]/50 text-xs font-bold text-[#8C2637]">
              {labels.families.groomSide}
            </span>
            <p className="font-kn-heading text-base sm:text-lg font-bold text-[#651C2B] mt-3">
              {couple.groom.parentsKn}
            </p>
            <p className="font-kn-body text-xs sm:text-sm text-[#4A302C] mt-1">
              {couple.groom.nativePlaceKn}
            </p>
            {language === 'en' && (
              <p className="font-en-body text-xs text-[#4A302C]/80 mt-1.5">
                {couple.groom.parentsEn} ({couple.groom.nativePlaceEn})
              </p>
            )}
          </div>

          <div className="rounded-xl bg-[#F8F0E5] border border-[#B64C55]/40 p-5 text-center">
            <span className="inline-block px-3 py-0.5 rounded-full bg-[#FFF8F0] border border-[#B58A45]/50 text-xs font-bold text-[#8C2637]">
              {labels.families.brideSide}
            </span>
            <p className="font-kn-heading text-base sm:text-lg font-bold text-[#651C2B] mt-3">
              {couple.bride.parentsKn}
            </p>
            <p className="font-kn-body text-xs sm:text-sm text-[#4A302C] mt-1">
              {couple.bride.nativePlaceKn}
            </p>
            {language === 'en' && (
              <p className="font-en-body text-xs text-[#4A302C]/80 mt-1.5">
                {couple.bride.parentsEn} ({couple.bride.nativePlaceEn})
              </p>
            )}
          </div>
        </div>

        {/* Hosts / Inviters (ತಮ್ಮ ಆಗಮನಾಭಿಲಾಷಿಗಳು) */}
        <div className="mt-6 rounded-xl bg-[#FFF8F0] border border-[#B58A45]/45 p-5 text-center">
          <p className="font-kn-heading text-sm sm:text-base font-bold text-[#B64C55] flex items-center justify-center gap-2">
            <HeartHandshake className="w-4 h-4" />
            {language === 'kn' ? families.invitersHeadingKn : families.invitersHeadingEn}
          </p>
          <div className="mt-2 space-y-1">
            {families.inviters.map((person) => (
              <div key={person.nameKn}>
                <p className="font-kn-heading text-lg sm:text-xl font-bold text-[#8C2637]">
                  {person.nameKn}
                </p>
                {language === 'en' && person.nameEn && (
                  <p className="font-en-body text-xs text-[#4A302C]/80">{person.nameEn}</p>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Elders (ಹಿರಿಯಾಸೆ :) */}
        <div className="mt-6 text-center">
          <div className="flex justify-center mb-1">
            <KalashaMotif className="w-8 h-10 opacity-85" />
          </div>
          <h3 className="font-kn-heading text-base sm:text-lg font-bold text-[#8C2637]">
            {language === 'kn' ? families.eldersHeadingKn : families.eldersHeadingEn}
          </h3>
          <div className="mt-2 space-y-1">
            {families.elders.map((elder) => (
              <div key={elder.nameKn}>
                <p className="font-kn-heading text-sm sm:text-base font-semibold text-[#651C2B]">
                  {elder.nameKn}
                </p>
                {language === 'en' && elder.nameEn && (
                  <p className="font-en-body text-xs text-[#4A302C]/80">{elder.nameEn}</p>
                )}
              </div>
            ))}
          </div>
        </div>

        <OrnamentalDivider className="my-5" />

        {/* Well-Wishers Two Columns (ತಮ್ಮ ಸುಖಾಗಮನ ಬಯಸುವವರು) */}
        <div>
          <h3 className="font-kn-heading text-base sm:text-lg font-bold text-[#8C2637] text-center mb-4 flex items-center justify-center gap-2">
            <Users className="w-4 h-4 text-[#B64C55]" />
            <span>
              {language === 'kn'
                ? families.wellWishersHeadingKn
                : families.wellWishersHeadingEn}
            </span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-8 bg-[#F8F0E5]/75 border border-[#B64C55]/30 rounded-xl p-4 sm:p-6">
            <ul className="space-y-1 text-center md:text-left">
              {families.wellWishersLeft.map((member) => (
                <MemberLine key={member.nameKn} member={member} language={language} />
              ))}
            </ul>
            <ul className="space-y-1 text-center md:text-left">
              {families.wellWishersRight.map((member) => (
                <MemberLine key={member.nameKn} member={member} language={language} />
              ))}
            </ul>
          </div>

          {families.featuredRelative && (
            <div className="mt-4 text-center">
              <p className="font-kn-heading text-sm sm:text-base font-bold text-[#651C2B]">
                {families.featuredRelative.nameKn}
              </p>
              {language === 'en' && families.featuredRelative.nameEn && (
                <p className="font-en-body text-xs text-[#4A302C]/85">
                  {families.featuredRelative.nameEn}
                </p>
              )}
              {families.featuredRelative.roleOrTitle && (
                <p className="font-en-body text-xs font-medium text-[#8C2637]">
                  {families.featuredRelative.roleOrTitle}
                </p>
              )}
            </div>
          )}
        </div>

        {/* Extended Families & Kohalli Elders */}
        <div className="mt-6 rounded-xl bg-[#F8F0E5] border border-[#B58A45]/40 px-4 sm:px-6 py-4 text-center">
          <p className="font-kn-heading text-sm sm:text-base font-bold text-[#8C2637] leading-relaxed">
            {families.extendedFamiliesKn}
          </p>
          {language === 'en' && (
            <p className="font-en-body text-xs sm:text-sm text-[#4A302C]/85 mt-1">
              {families.extendedFamiliesEn}
            </p>
          )}
        </div>

        {/* Children's Special Invitation */}
        <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3 text-center">
          {families.childrenInvites.map((invite) => (
            <div
              key={invite.promptKn}
              className="rounded-xl bg-[#FFF8F0] border border-[#C97B7E]/50 px-4 py-3"
            >
              <p className="font-kn-body text-xs sm:text-sm italic text-[#B64C55]">
                {language === 'kn' ? invite.promptKn : invite.promptEn}
              </p>
              <p className="font-kn-heading text-sm sm:text-base font-bold text-[#651C2B] mt-1">
                {language === 'kn' ? invite.namesKn : invite.namesEn}
              </p>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};
