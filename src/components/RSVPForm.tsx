import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Check, Copy, MessageCircle, Send } from 'lucide-react';
import type { LanguageCode, WeddingConfig } from '../types/wedding';
import type { UILabels } from '../config/i18n';
import { OrnamentalDivider } from './ornaments/KarnatakaMotifs';

interface RSVPFormProps {
  config: WeddingConfig;
  labels: UILabels;
  language: LanguageCode;
}

type AttendanceChoice = 'yes' | 'no';

export const RSVPForm: React.FC<RSVPFormProps> = ({ config, labels, language }) => {
  const shouldReduceMotion = useReducedMotion();
  const [guestName, setGuestName] = useState('');
  const [phone, setPhone] = useState('');
  const [guestsCount, setGuestsCount] = useState('2');
  const [attendance, setAttendance] = useState<AttendanceChoice>('yes');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<string[]>([]);
  const [preparedMessage, setPreparedMessage] = useState<string | null>(null);
  const [statusNote, setStatusNote] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const sanitizedWaNumber = config.rsvp.whatsappNumber.replace(/[^\d]/g, '');
  const hasWhatsappConfigured = sanitizedWaNumber.length >= 10;

  const buildFormattedMessage = () => {
    const attendanceText =
      attendance === 'yes'
        ? 'ಹೌದು, ಬರುತ್ತೇವೆ (Yes, we will attend)'
        : 'ಮದುವೆಗೆ ಬರಲು ಸಾಧ್ಯವಾಗುವುದಿಲ್ಲ (Sorry, cannot attend)';

    const lines = [
      config.invocations.mainCardInvocationKn,
      `🌸 *ಮದುವೆಯ RSVP — ${config.couple.groom.nameKn} ♥ ${config.couple.bride.nameKn}*`,
      `ಅತಿಥಿ ಹೆಸರು (Name): ${guestName.trim()}`,
      `ಮೊಬೈಲ್ (Mobile): ${phone.trim()}`,
      `ಆಗಮಿಸುವವರ ಸಂಖ್ಯೆ (Guests): ${attendance === 'yes' ? guestsCount : '0'}`,
      `ಹಾಜರಾತಿ (Attendance): ${attendanceText}`,
    ];
    if (message.trim()) {
      lines.push(`ಶುಭಾಶಯ (Message): ${message.trim()}`);
    }
    return lines.join('\n');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors: string[] = [];

    if (!guestName.trim()) {
      validationErrors.push(labels.rsvp.errors.nameRequired);
    }
    const digitsOnly = phone.replace(/[^\d]/g, '');
    if (digitsOnly.length < 10) {
      validationErrors.push(labels.rsvp.errors.phoneInvalid);
    }
    const parsedGuests = Number(guestsCount);
    if (
      attendance === 'yes' &&
      (Number.isNaN(parsedGuests) || parsedGuests < 1 || parsedGuests > config.rsvp.maxGuests)
    ) {
      validationErrors.push(labels.rsvp.errors.guestsInvalid);
    }

    if (validationErrors.length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors([]);
    const formatted = buildFormattedMessage();
    setPreparedMessage(formatted);

    // Optional backend submission if explicitly configured
    if (config.rsvp.backendEndpoint) {
      setIsSubmitting(true);
      try {
        const res = await fetch(config.rsvp.backendEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            guestName: guestName.trim(),
            phone: phone.trim(),
            guestsCount: attendance === 'yes' ? parsedGuests : 0,
            attendance,
            message: message.trim(),
            submittedAt: new Date().toISOString(),
          }),
        });
        if (!res.ok) throw new Error('RSVP endpoint returned error');
        setStatusNote(labels.rsvp.submittedBackendNote);
      } catch {
        setStatusNote(labels.rsvp.submittedLocalNote);
      } finally {
        setIsSubmitting(false);
      }
    } else {
      setStatusNote(labels.rsvp.submittedLocalNote);
    }

    if (hasWhatsappConfigured) {
      const waUrl = `https://wa.me/${sanitizedWaNumber}?text=${encodeURIComponent(formatted)}`;
      window.open(waUrl, '_blank', 'noopener,noreferrer');
    }
  };

  const handleCopyMessage = async () => {
    if (!preparedMessage) return;
    try {
      await navigator.clipboard.writeText(preparedMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard fallback ignored cleanly
    }
  };

  return (
    <section id="rsvp" className="py-8 sm:py-12 px-3 sm:px-6">
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.65 }}
        className="max-w-3xl mx-auto rounded-2xl cream-card-surface invitation-double-border px-5 sm:px-10 py-8 sm:py-10"
      >
        <div className="text-center">
          <h2 className="font-kn-heading text-2xl sm:text-3xl font-bold text-[#8C2637]">
            {language === 'kn' ? config.rsvp.headingKn : config.rsvp.headingEn}
          </h2>
          <p className="font-en-heading text-base sm:text-lg italic text-[#651C2B] mt-0.5">
            {language === 'kn' ? config.rsvp.headingEn : config.rsvp.headingKn}
          </p>
          <p className="font-kn-body text-xs sm:text-sm text-[#4A302C]/85 mt-2">
            {language === 'kn' ? config.rsvp.subtitleKn : config.rsvp.subtitleEn}
          </p>
        </div>

        <OrnamentalDivider className="my-5" />

        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          {errors.length > 0 && (
            <div
              role="alert"
              className="rounded-xl bg-[#8C2637]/10 border border-[#8C2637] px-4 py-3 text-xs sm:text-sm text-[#651C2B] space-y-1"
            >
              {errors.map((err) => (
                <p key={err}>{err}</p>
              ))}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="rsvp-name"
                className="block font-kn-heading text-sm font-semibold text-[#651C2B] mb-1.5"
              >
                {labels.rsvp.nameLabel} *
              </label>
              <input
                id="rsvp-name"
                type="text"
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                placeholder={labels.rsvp.namePlaceholder}
                className="w-full rounded-xl bg-[#FFF8F0] border border-[#B64C55]/45 px-4 py-2.5 text-sm text-[#4A302C] placeholder-[#4A302C]/45 focus:outline-none focus:border-[#8C2637] focus:ring-1 focus:ring-[#8C2637]"
                required
              />
            </div>

            <div>
              <label
                htmlFor="rsvp-phone"
                className="block font-kn-heading text-sm font-semibold text-[#651C2B] mb-1.5"
              >
                {labels.rsvp.phoneLabel} *
              </label>
              <input
                id="rsvp-phone"
                type="tel"
                inputMode="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder={labels.rsvp.phonePlaceholder}
                className="w-full rounded-xl bg-[#FFF8F0] border border-[#B64C55]/45 px-4 py-2.5 text-sm text-[#4A302C] placeholder-[#4A302C]/45 focus:outline-none focus:border-[#8C2637] focus:ring-1 focus:ring-[#8C2637]"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="rsvp-guests"
                className="block font-kn-heading text-sm font-semibold text-[#651C2B] mb-1.5"
              >
                {labels.rsvp.guestsLabel}
              </label>
              <select
                id="rsvp-guests"
                value={guestsCount}
                onChange={(e) => setGuestsCount(e.target.value)}
                disabled={attendance === 'no'}
                className="w-full rounded-xl bg-[#FFF8F0] border border-[#B64C55]/45 px-4 py-2.5 text-sm text-[#4A302C] focus:outline-none focus:border-[#8C2637] disabled:opacity-50"
              >
                {Array.from({ length: config.rsvp.maxGuests }, (_, i) => i + 1).map((n) => (
                  <option key={n} value={n}>
                    {n}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <span className="block font-kn-heading text-sm font-semibold text-[#651C2B] mb-1.5">
                {labels.rsvp.attendanceLabel}
              </span>
              <div className="grid grid-cols-1 gap-2">
                <label className="flex items-center gap-2.5 rounded-xl bg-[#FFF8F0] border border-[#B64C55]/40 px-3.5 py-2 text-xs sm:text-sm text-[#4A302C] cursor-pointer hover:border-[#8C2637]">
                  <input
                    type="radio"
                    name="attendance"
                    checked={attendance === 'yes'}
                    onChange={() => setAttendance('yes')}
                    className="accent-[#8C2637]"
                  />
                  <span>{labels.rsvp.attendYes}</span>
                </label>
                <label className="flex items-center gap-2.5 rounded-xl bg-[#FFF8F0] border border-[#B64C55]/40 px-3.5 py-2 text-xs sm:text-sm text-[#4A302C] cursor-pointer hover:border-[#8C2637]">
                  <input
                    type="radio"
                    name="attendance"
                    checked={attendance === 'no'}
                    onChange={() => setAttendance('no')}
                    className="accent-[#8C2637]"
                  />
                  <span>{labels.rsvp.attendNo}</span>
                </label>
              </div>
            </div>
          </div>

          <div>
            <label
              htmlFor="rsvp-message"
              className="block font-kn-heading text-sm font-semibold text-[#651C2B] mb-1.5"
            >
              {labels.rsvp.messageLabel}
            </label>
            <textarea
              id="rsvp-message"
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={labels.rsvp.messagePlaceholder}
              className="w-full rounded-xl bg-[#FFF8F0] border border-[#B64C55]/45 px-4 py-2.5 text-sm text-[#4A302C] placeholder-[#4A302C]/45 focus:outline-none focus:border-[#8C2637] focus:ring-1 focus:ring-[#8C2637]"
            />
          </div>

          <div className="pt-2 text-center">
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full sm:w-auto min-w-[220px] inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-r from-[#8C2637] via-[#B64C55] to-[#8C2637] text-[#FFF8F0] border border-[#B58A45] font-kn-heading text-base font-bold shadow-md hover:shadow-lg transition-all cursor-pointer disabled:opacity-60"
            >
              {hasWhatsappConfigured ? (
                <MessageCircle className="w-4 h-4" />
              ) : (
                <Send className="w-4 h-4" />
              )}
              <span>{labels.rsvp.submitBtn}</span>
            </button>

            <p className="mt-2.5 text-xs text-[#4A302C]/75 font-kn-body">
              {hasWhatsappConfigured
                ? labels.rsvp.whatsappNote
                : labels.rsvp.whatsappUnconfiguredNote}
            </p>
          </div>
        </form>

        {/* Formatted WhatsApp Message Preview */}
        {preparedMessage && (
          <div className="mt-6 rounded-xl bg-[#F8F0E5] border border-[#B58A45]/60 p-4 sm:p-5">
            <div className="flex items-center justify-between gap-2 mb-2">
              <h3 className="font-kn-heading text-sm font-bold text-[#8C2637]">
                {labels.rsvp.previewTitle}
              </h3>
              <button
                type="button"
                onClick={handleCopyMessage}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFF8F0] border border-[#B64C55]/50 text-xs font-semibold text-[#651C2B] hover:border-[#8C2637] cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? labels.rsvp.copied : labels.rsvp.copyMessage}</span>
              </button>
            </div>
            {statusNote && (
              <p className="text-xs font-medium text-[#8C2637] mb-2">{statusNote}</p>
            )}
            <pre className="whitespace-pre-wrap font-kn-body text-xs sm:text-sm text-[#4A302C] bg-[#FFF8F0] rounded-lg p-3 border border-[#B58A45]/30">
              {preparedMessage}
            </pre>
          </div>
        )}
      </motion.div>
    </section>
  );
};
