export type LanguageCode = 'kn' | 'en';

export type ThemeId =
  | 'traditional-kannada'
  | 'modern-minimalist'
  | 'royal-indian'
  | 'floral'
  | 'luxury'
  | 'traditional-telugu'
  | 'traditional-hindi'
  | 'english-classic';

export interface BilingualText {
  kn: string;
  en: string;
}

export interface ThemeTokens {
  id: ThemeId;
  name: string;
  description: string;
  colors: {
    bgPrimary: string;
    bgSecondary: string;
    accentPrimary: string;
    accentDeep: string;
    accentMaroon: string;
    accentRose: string;
    accentGold: string;
    textPrimary: string;
  };
  fonts: {
    kannadaHeading: string;
    kannadaBody: string;
    englishHeading: string;
    englishBody: string;
  };
  paperTexture: 'antique-ivory' | 'clean-linen' | 'royal-parchment';
  ornamentStyle: 'karnataka-red' | 'minimal' | 'royal-arch';
}

export interface PersonDetails {
  honorificKn: string;
  honorificEn: string;
  nameKn: string;
  nameEn: string;
  fullNameKn: string;
  fullNameEn: string;
  qualifications?: string;
  parentageLineKn: string;
  parentageLineEn: string;
  parentsKn: string;
  parentsEn: string;
  nativePlaceKn: string;
  nativePlaceEn: string;
  photoUrl?: string;
}

export interface FamilyMember {
  nameKn: string;
  nameEn?: string;
  roleOrTitle?: string;
}

export interface CeremonyEvent {
  id: string;
  titleKn: string;
  titleEn: string;
  dateKn: string;
  dateEn: string;
  timeKn: string;
  timeEn: string;
  muhurthaDetailsKn: string;
  muhurthaDetailsEn: string;
  descriptionKn: string;
  descriptionEn: string;
  venueKn?: string;
  venueEn?: string;
}

export interface GalleryItem {
  id: string;
  category: 'couple' | 'engagement' | 'pre-wedding' | 'family';
  titleKn: string;
  titleEn: string;
  captionKn: string;
  captionEn: string;
  /** Replace with real image path e.g. '/images/couple-1.jpg'. Leave empty to render an elegant placeholder frame. */
  imageUrl?: string;
  aspect?: 'portrait' | 'landscape' | 'square';
}

export interface WeddingConfig {
  template: {
    themeId: ThemeId;
    defaultLanguage: LanguageCode;
    allowLanguageToggle: boolean;
    showEnvelopeIntro: boolean;
  };
  invocations: {
    envelopeTopKn: string;
    envelopeTopEn: string;
    mainCardInvocationKn: string;
    mainCardInvocationEn: string;
    venueCardInvocationKn: string;
    venueCardInvocationEn: string;
  };
  couple: {
    groom: PersonDetails;
    bride: PersonDetails;
    hashtagOrMonogram?: string;
  };
  invitation: {
    greetingKn: string;
    greetingEn: string;
    preambleKn: string;
    preambleEn: string;
    mainHeadingKn: string;
    mainHeadingEn: string;
    mainMessageKn: string;
    mainMessageEn: string;
    closingBlessingKn: string;
    closingBlessingEn: string;
  };
  weddingDateTime: {
    /** ISO string with explicit +05:30 IST offset for accurate countdown everywhere */
    isoDateTimeIST: string;
    dayKn: string;
    dayEn: string;
    dateDisplayKn: string;
    dateDisplayEn: string;
    cardDateNumeric: string;
    timeDisplayKn: string;
    timeDisplayEn: string;
    lagnaKn: string;
    lagnaEn: string;
    panchangaKn: string;
    panchangaEn: string;
  };
  ceremonies: CeremonyEvent[];
  venue: {
    headingKn: string;
    headingEn: string;
    nameKn: string;
    nameEn: string;
    addressLinesKn: string[];
    addressLinesEn: string[];
    cityDistrictKn: string;
    cityDistrictEn: string;
    /** Used for Google Maps search/directions/embed. Replace with exact lat,lng or Place URL if desired. */
    googleMapsQuery: string;
    googleMapsUrl?: string;
    isExactLocationConfirmed: boolean;
  };
  families: {
    invitersHeadingKn: string;
    invitersHeadingEn: string;
    inviters: FamilyMember[];
    eldersHeadingKn: string;
    eldersHeadingEn: string;
    elders: FamilyMember[];
    wellWishersHeadingKn: string;
    wellWishersHeadingEn: string;
    wellWishersLeft: FamilyMember[];
    wellWishersRight: FamilyMember[];
    featuredRelative?: FamilyMember;
    extendedFamiliesKn: string;
    extendedFamiliesEn: string;
    childrenInvites: Array<{
      promptKn: string;
      promptEn: string;
      namesKn: string;
      namesEn: string;
    }>;
  };
  gallery: {
    headingKn: string;
    headingEn: string;
    subtitleKn: string;
    subtitleEn: string;
    items: GalleryItem[];
  };
  rsvp: {
    headingKn: string;
    headingEn: string;
    subtitleKn: string;
    subtitleEn: string;
    /** Include country code without + e.g. '919876543210'. Leave empty until configured. */
    whatsappNumber: string;
    whatsappRecipientLabelKn: string;
    whatsappRecipientLabelEn: string;
    /** Optional backend POST endpoint. Leave empty if using WhatsApp-only RSVP. */
    backendEndpoint: string;
    maxGuests: number;
  };
  audio: {
    enabled: boolean;
    /** Path to royalty-free MP3/WAV in public/audio/. Falls back to gentle synthesized raga notes if unset or missing. */
    src: string;
    titleKn: string;
    titleEn: string;
    subtitleKn: string;
    subtitleEn: string;
  };
  seo: {
    title: string;
    description: string;
    shareMessageKn: string;
    shareMessageEn: string;
  };
}
