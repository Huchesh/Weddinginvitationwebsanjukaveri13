# Reusable Digital Wedding Invitation Product — Setup & Customization Guide

This project is architected so you can launch a bespoke, premium wedding invitation website for a new couple in **30–60 minutes** without rewriting core components.

## Architecture Overview

- **`src/types/wedding.ts`**: Strongly typed schema for couple info, families, ceremonies, venue, gallery, RSVP, audio, SEO, and themes.
- **`src/config/weddingConfig.ts`**: **Single Source of Truth** for all wedding content. Edit this file to customize a new wedding.
- **`src/config/themes.ts`**: Theme preset registry (`traditional-kannada` active, with extensible typed slots for `modern-minimalist`, `royal-indian`, `floral`, `luxury`, `traditional-telugu`, `traditional-hindi`, and `english-classic`).
- **`src/config/i18n.ts`**: Bilingual UI label dictionary (`kn` / `en`).
- **`src/components/`**: Reusable, config-driven presentation components (`WeddingEnvelope`, `InvitationReveal`, `WeddingHero`, `CountdownTimer`, `WeddingDetails`, `FamilySection`, `WeddingVenue`, `PhotoGallery`, `RSVPForm`, `MusicPlayer`, `Footer`).

---

## 30–60 Minute New Couple Onboarding Checklist

1. **Duplicate the template repository** for the new client.
2. **Edit `src/config/weddingConfig.ts`**:
   - Update `invocations` (e.g., `|| ಶ್ರೀ ಗಣಾಧಿಪತಯೇ ನಮಃ ||` or family Kuladevata).
   - Update `couple.groom` and `couple.bride` (Kannada & English names, honorifics, qualifications, parents).
   - Update `weddingDateTime.isoDateTimeIST` (keep the `+05:30` IST offset for accurate global countdowns) and Panchanga details.
   - Update `ceremonies` array with all events (Haldi, Muhurtha, Reception, etc.).
   - Update `venue` (`nameKn`, `nameEn`, `addressLinesKn`, `googleMapsQuery`, `googleMapsUrl`).
   - Update `families` (hosts, elders, two-column well-wishers, extended families, children's invites).
   - Set `rsvp.whatsappNumber` (with country code, no `+`, e.g. `'919876543210'`). Optionally configure `rsvp.backendEndpoint` if connecting a backend form handler.
3. **Replace Gallery Photos**:
   - Place client photos in `public/images/` (recommended compressed `.webp` or `.jpg`).
   - Set `imageUrl: '/images/photo-1.jpg'` on each item in `weddingConfig.gallery.items`.
4. **Add Custom Music (Optional)**:
   - Place a royalty-free `.mp3` or `.wav` in `public/audio/` and set `weddingConfig.audio.src`.
   - If left empty, a gentle built-in traditional Bhupali raga synthesizer plays on user toggle.
5. **Update SEO & Open Graph (`index.html` & `weddingConfig.seo`)**:
   - Update `<title>`, `<meta name="description">`, `og:title`, `og:description`, and `og:image` (`1200x630` preview card for WhatsApp).
6. **Build & Deploy**:
   - Run `npm run build` and deploy `dist/` to Vercel, Netlify, or Cloudflare Pages.
