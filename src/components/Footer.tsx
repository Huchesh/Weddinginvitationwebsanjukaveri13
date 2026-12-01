import React, { useState } from 'react';
import { Check, Link2, Share2 } from 'lucide-react';
import type { LanguageCode, WeddingConfig } from '../types/wedding';
import type { UILabels } from '../config/i18n';
import {
  FloralGarlandStrip,
  KalashaMotif,
  OrnamentalDivider,
} from './ornaments/KarnatakaMotifs';

interface FooterProps {
  config: WeddingConfig;
  labels: UILabels;
  language: LanguageCode;
}

export const Footer: React.FC<FooterProps> = ({ config, labels, language }) => {
  const [copiedLink, setCopiedLink] = useState(false);

  const shareUrl = typeof window !== 'undefined' ? window.location.href : '';
  const shareText =
    language === 'kn' ? config.seo.shareMessageKn : config.seo.shareMessageEn;
  const whatsappShareUrl = `https://wa.me/?text=${encodeURIComponent(
    `${shareText}${shareUrl ? `\n${shareUrl}` : ''}`
  )}`;

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2000);
    } catch {
      // Clipboard fallback ignored
    }
  };

  return (
    <footer className="pt-6 pb-16 px-3 sm:px-6">
      <div className="max-w-4xl mx-auto rounded-2xl cream-card-surface invitation-double-border overflow-hidden text-center">
        <FloralGarlandStrip className="w-full h-6 opacity-85" />

        <div className="px-5 sm:px-10 py-8">
          <div className="flex justify-center mb-3">
            <KalashaMotif className="w-10 h-12 opacity-90" />
          </div>

          <p className="font-kn-heading text-lg sm:text-2xl font-bold text-[#8C2637]">
            {config.invitation.closingBlessingKn}
          </p>
          <p className="font-en-heading text-sm sm:text-base italic text-[#651C2B] mt-1">
            {config.invitation.closingBlessingEn}
          </p>

          <OrnamentalDivider className="my-5" />

          {/* Hosts from the invitation */}
          <p className="font-kn-heading text-xs font-semibold text-[#B64C55]">
            {config.families.invitersHeadingKn}
          </p>
          <div className="mt-1.5 space-y-0.5">
            {config.families.inviters.map((person) => (
              <p key={person.nameKn} className="font-kn-heading text-base font-bold text-[#651C2B]">
                {person.nameKn}
              </p>
            ))}
          </div>

          <p className="font-kn-heading text-xl font-bold text-[#8C2637] mt-4">
            {config.couple.groom.nameKn} <span className="text-[#B64C55]">♥</span>{' '}
            {config.couple.bride.nameKn}
          </p>
          <p className="font-en-body text-xs text-[#4A302C]/80 mt-0.5">
            {config.weddingDateTime.dateDisplayEn} · {config.venue.cityDistrictEn}
          </p>

          {/* Share Controls */}
          <div className="mt-6 pt-5 border-t border-[#B58A45]/35">
            <p className="font-kn-body text-xs text-[#4A302C]/85 mb-3">
              {labels.footer.shareTitle}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <a
                href={whatsappShareUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#8C2637] text-[#FFF8F0] border border-[#B58A45] text-xs sm:text-sm font-semibold hover:bg-[#651C2B] transition-colors"
              >
                <Share2 className="w-4 h-4" />
                <span>{labels.footer.shareButton}</span>
              </a>
              <button
                type="button"
                onClick={handleCopyLink}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#F8F0E5] text-[#651C2B] border border-[#B64C55]/50 text-xs sm:text-sm font-semibold hover:border-[#8C2637] transition-colors cursor-pointer"
              >
                {copiedLink ? <Check className="w-4 h-4" /> : <Link2 className="w-4 h-4" />}
                <span>{copiedLink ? labels.footer.copiedLink : 'Copy Invite Link'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
