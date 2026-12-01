import type { WeddingConfig } from '../types/wedding';

/**
 * ============================================================================
 * CENTRALIZED WEDDING CONFIGURATION (Source of Truth)
 * ============================================================================
 * Extracted directly from the uploaded traditional Kannada wedding cards.
 *
 * FREELANCE REUSE CHECKLIST (Customize a new couple's website in 30-60 mins):
 * 1. Update `template.themeId` & `defaultLanguage`
 * 2. Replace `invocations`, `couple`, `invitation`, and `weddingDateTime`
 * 3. Update `ceremonies` and `venue` (set `googleMapsQuery` / `googleMapsUrl`)
 * 4. Update `families` (inviters, elders, well-wishers, extended families)
 * 5. Replace `gallery.items` imageUrl paths with real photos in `public/images/`
 * 6. Set `rsvp.whatsappNumber` (with country code, e.g. '9198XXXXXXXX')
 * 7. Optionally add a royalty-free MP3 in `public/audio/` & update `audio.src`
 * 8. Update `seo` metadata & `index.html` Open Graph tags
 * ============================================================================
 */
export const weddingConfig: WeddingConfig = {
  template: {
    themeId: 'traditional-kannada',
    defaultLanguage: 'kn',
    allowLanguageToggle: true,
    showEnvelopeIntro: true,
  },

  invocations: {
    envelopeTopKn: '|| ಶ್ರೀ ಗಣಾಧಿಪತಯೇ ನಮಃ ||',
    envelopeTopEn: '|| Sri Ganadhipataye Namaha ||',
    mainCardInvocationKn: '|| ಶ್ರೀ ಯಲ್ಲಮ್ಮದೇವಿ ಪ್ರಸನ್ನ ||',
    mainCardInvocationEn: '|| Sri Yallammadevi Prasanna ||',
    venueCardInvocationKn: '|| ಶ್ರೀ ಖಂಡೋಬಾ ಪ್ರಸನ್ನ ||',
    venueCardInvocationEn: '|| Sri Khandoba Prasanna ||',
  },

  couple: {
    groom: {
      honorificKn: 'ಚಿ||',
      honorificEn: 'Chi.',
      nameKn: 'ಸಂಜೀವ',
      nameEn: 'Sanjeev',
      fullNameKn: 'ಚಿ|| ಸಂಜೀವ',
      fullNameEn: 'Sanjeev Ajatarav',
      qualifications: 'M.Com., KSET',
      parentageLineKn: 'ಶ್ರೀಮತಿ ಕಸ್ತೂರಿ ಮತ್ತು ಶ್ರೀಕಾಂತ ಅಜಟರಾವ ಸಾ|| ಕೋಹಳ್ಳಿ ಇವರ ಸುಪುತ್ರ',
      parentageLineEn: 'Son of Smt. Kasturi & Sri Shrikant Ajatarav, Kohalli',
      parentsKn: 'ಶ್ರೀಮತಿ ಕಸ್ತೂರಿ ಮತ್ತು ಶ್ರೀ ಶ್ರೀಕಾಂತ ಅಜಟರಾವ',
      parentsEn: 'Smt. Kasturi & Sri Shrikant Ajatarav',
      nativePlaceKn: 'ಸಾ|| ಕೋಹಳ್ಳಿ',
      nativePlaceEn: 'Kohalli',
    },
    bride: {
      honorificKn: 'ಚಿ||ಕುಂ||ಸೌ||ಕಾಂ||',
      honorificEn: 'Chi. Kum. Sau. Kan.',
      nameKn: 'ಕಾವೇರಿ',
      nameEn: 'Kaveri',
      fullNameKn: 'ಚಿ||ಕುಂ||ಸೌ||ಕಾಂ|| ಕಾವೇರಿ',
      fullNameEn: 'Kaveri Kattimani',
      qualifications: 'M.Com.',
      parentageLineKn:
        'ಶ್ರೀಮತಿ ಜಗದೇವಿ ಮತ್ತು ಶ್ರೀ ರಾಜಶೇಖರ ಕಟ್ಟಿಮನಿ ಸಾ|| ಧೋಳಖೇಡ ತಾ|| ಚಡಚಣ, ಜಿ|| ವಿಜಯಪುರ ಇವರ ಸುಪುತ್ರಿ',
      parentageLineEn:
        'Daughter of Smt. Jagadevi & Sri Rajashekhar Kattimani, Dholkhed, Tq: Chadachan, Dist: Vijayapura',
      parentsKn: 'ಶ್ರೀಮತಿ ಜಗದೇವಿ ಮತ್ತು ಶ್ರೀ ರಾಜಶೇಖರ ಕಟ್ಟಿಮನಿ',
      parentsEn: 'Smt. Jagadevi & Sri Rajashekhar Kattimani',
      nativePlaceKn: 'ಸಾ|| ಧೋಳಖೇಡ, ತಾ|| ಚಡಚಣ, ಜಿ|| ವಿಜಯಪುರ',
      nativePlaceEn: 'Dholkhed, Tq: Chadachan, Dist: Vijayapura',
    },
    hashtagOrMonogram: 'ಸಂ ♥ ಕಾ',
  },

  invitation: {
    greetingKn: 'ಸಪ್ರೇಮ ವಂದನೆಗಳು,',
    greetingEn: 'Warm & Respectful Greetings,',
    preambleKn:
      'ಸಾಂಪ್ರತ ಶ್ರೀ ಕುಲದೇವರ ಅನುಗ್ರಹದಿಂದ ಹಾಗೂ ಶ್ರೀ ಗುರು ಹಿರಿಯರ ಕೃಪಾಶೀರ್ವಾದದಿಂದ ಈಗ ನಮ್ಮ ಮನೆಯಲ್ಲಿ ನಮ್ಮ ದ್ವಿತೀಯ ಸುಪುತ್ರನ ಲಗ್ನ ನೇಮಿಸಿದ ವಿವರ',
    preambleEn:
      'By the grace of our Kuladevata and the auspicious blessings of our elders and gurus, we joyfully share the wedding invitation of our second son.',
    mainHeadingKn: '* ಇವರ ಶುಭ ವಿವಾಹವು *',
    mainHeadingEn: '* Their Auspicious Wedding *',
    mainMessageKn:
      'ಇದೇ ಶಾಲಿವಾಹನ ಶಕೆ 1948 ಪರಾಭವನಾಮ ಸಂವತ್ಸರ, ಮಾರ್ಗಶಿರ ಮಾಸ, ಶುಕ್ಲ ಪಕ್ಷ, ಚತುರ್ಥಿ, ರವಿವಾರ ದಿನಾಂಕ 13-12-2026 ರಂದು ಬೆಳಗ್ಗೆ 12-19 ಘಂಟೆಗೆ ಸಲ್ಲುವ ಅಭಿಜಿತ್ ಲಗ್ನದ ಶುಭ ಮುಹೂರ್ತದಲ್ಲಿ ಮಾಂಗಲ್ಯಧಾರಣ ವ ಅಕ್ಷತಾರೋಪಣವನ್ನು ನೆರವೇರಿಸುವುದಾಗಿ ಗುರು-ಹಿರಿಯರು ನಿಶ್ಚಯಿಸಿದ್ದಾರೆ. ಕಾರಣ ತಾವೆಲ್ಲರೂ ಸಹ-ಕುಟುಂಬಿ, ಪರಿವಾರದೊಡನೆ ಆಗಮಿಸಿ ವಧು-ವರರಿಗೆ ಆಶೀರ್ವದಿಸಬೇಕಾಗಿ ವಿನಂತಿ.',
    mainMessageEn:
      'On Sunday, 13th December 2026 (Shalivahana Shaka 1948, Parabhava Nama Samvatsara, Margashira Masa, Shukla Paksha, Chaturthi), in the auspicious Abhijit Lagna Muhurtha at 12:19 PM, the sacred Mangalyadharana and Akshataropana ceremony will be performed as fixed by our elders. We cordially invite you to grace the occasion with your family and bless the bride and groom.',
    closingBlessingKn: 'ನಿಮ್ಮ ಉಪಸ್ಥಿತಿಯೇ ನಮ್ಮ ಸಂತೋಷವನ್ನು ಹೆಚ್ಚಿಸುತ್ತದೆ.',
    closingBlessingEn: 'Your gracious presence multiplies our joy and blessings.',
  },

  weddingDateTime: {
    isoDateTimeIST: '2026-12-13T12:19:00+05:30',
    dayKn: 'ರವಿವಾರ',
    dayEn: 'Sunday',
    dateDisplayKn: '೧೩ ಡಿಸೆಂಬರ್ ೨೦೨೬',
    dateDisplayEn: '13 December 2026',
    cardDateNumeric: '13-12-2026',
    timeDisplayKn: 'ಬೆಳಗ್ಗೆ 12-19 ಘಂಟೆಗೆ',
    timeDisplayEn: '12:19 PM',
    lagnaKn: 'ಅಭಿಜಿತ್ ಲಗ್ನದ ಶುಭ ಮುಹೂರ್ತ',
    lagnaEn: 'Auspicious Abhijit Lagna Muhurtha',
    panchangaKn: 'ಶಾಲಿವಾಹನ ಶಕೆ 1948 ಪರಾಭವನಾಮ ಸಂವತ್ಸರ, ಮಾರ್ಗಶಿರ ಮಾಸ, ಶುಕ್ಲ ಪಕ್ಷ, ಚತುರ್ಥಿ',
    panchangaEn: 'Shalivahana Shaka 1948 · Parabhava Samvatsara · Margashira Shukla Chaturthi',
  },

  ceremonies: [
    {
      id: 'vivaha-muhurtha',
      titleKn: 'ಮಾಂಗಲ್ಯಧಾರಣ ಮತ್ತು ಅಕ್ಷತಾರೋಪಣ',
      titleEn: 'Mangalyadharana & Akshataropana',
      dateKn: 'ರವಿವಾರ, ೧೩ ಡಿಸೆಂಬರ್ ೨೦೨೬ (13-12-2026)',
      dateEn: 'Sunday, 13 December 2026',
      timeKn: 'ಬೆಳಗ್ಗೆ 12-19 ಘಂಟೆಗೆ (ಅಭಿಜಿತ್ ಲಗ್ನ)',
      timeEn: '12:19 PM (Abhijit Lagna)',
      muhurthaDetailsKn:
        'ಶಾಲಿವಾಹನ ಶಕೆ 1948 ಪರಾಭವನಾಮ ಸಂವತ್ಸರ, ಮಾರ್ಗಶಿರ ಮಾಸ, ಶುಕ್ಲ ಪಕ್ಷ, ಚತುರ್ಥಿ',
      muhurthaDetailsEn:
        'Shalivahana Shaka 1948, Parabhava Nama Samvatsara, Margashira Masa, Shukla Paksha, Chaturthi',
      descriptionKn:
        'ಸಕಲ ವೇದಮಂತ್ರ ಘೋಷ, ಮಂಗಳ ವಾದ್ಯಗಳ ನಾದ ಹಾಗೂ ಗುರು-ಹಿರಿಯರ ಆಶೀರ್ವಾದಗಳೊಂದಿಗೆ ಶುಭ ವಿವಾಹ ಸಮಾರಂಭ.',
      descriptionEn:
        'Sacred Vedic wedding ceremony accompanied by traditional Mangala Vadya, Mangalyadharana, and Akshataropana blessings from elders and loved ones.',
      venueKn: 'ಶ್ರೀ ಅಪ್ಪಯ್ಯಸ್ವಾಮಿ ಮಂಗಳ ಕಾರ್ಯಾಲಯ, ಕೋಹಳ್ಳಿ',
      venueEn: 'Sri Appayyaswami Mangala Karyalaya, Kohalli',
    },
  ],

  venue: {
    headingKn: '* ವಿವಾಹ ಸ್ಥಳ *',
    headingEn: 'Wedding Venue',
    nameKn: 'ಶ್ರೀ ಅಪ್ಪಯ್ಯಸ್ವಾಮಿ ಮಂಗಳ ಕಾರ್ಯಾಲಯ',
    nameEn: 'Sri Appayyaswami Mangala Karyalaya',
    addressLinesKn: ['ಕೋಹಳ್ಳಿ', 'ತಾ|| ಅಥಣಿ, ಜಿ|| ಬೆಳಗಾವಿ'],
    addressLinesEn: ['Kohalli', 'Tq: Athani, Dist: Belagavi, Karnataka'],
    cityDistrictKn: 'ಕೋಹಳ್ಳಿ, ಅಥಣಿ, ಬೆಳಗಾವಿ',
    cityDistrictEn: 'Kohalli, Athani, Belagavi',
    // Exact Google Maps search query built directly from the printed card venue address
    googleMapsQuery: 'Sri Appayyaswami Mangala Karyalaya, Kohalli, Athani, Belagavi, Karnataka',
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Sri+Appayyaswami+Mangala+Karyalaya+Kohalli+Athani+Belagavi+Karnataka',
    isExactLocationConfirmed: true,
  },

  families: {
    invitersHeadingKn: 'ತಮ್ಮ ಆಗಮನಾಭಿಲಾಷಿಗಳು',
    invitersHeadingEn: 'Hosts / Inviters',
    inviters: [
      {
        nameKn: 'ಶ್ರೀ ಶ್ರೀಕಾಂತ ಗೋಪಾಲ ಅಜಟರಾವ',
        nameEn: 'Sri Shrikant Gopal Ajatarav',
      },
      {
        nameKn: 'ಶ್ರೀಮತಿ ಕಸ್ತೂರಿ ಶ್ರೀಕಾಂತ ಅಜಟರಾವ',
        nameEn: 'Smt. Kasturi Shrikant Ajatarav',
      },
    ],
    eldersHeadingKn: 'ಹಿರಿಯಾಸೆ :',
    eldersHeadingEn: 'Elders (Hiriyase)',
    elders: [
      {
        nameKn: 'ಶ್ರೀಮತಿ ಸುಂದರಾಬಾಯಿ ಸದಾಶಿವ ಹೊನಕಾಂಡೆ',
        nameEn: 'Smt. Sundarabai Sadashiva Honakande',
      },
      {
        nameKn: 'ಶ್ರೀಮತಿ ತಿಪ್ಪವ್ವ ಸಾಬು ಅಜಟರಾವ',
        nameEn: 'Smt. Thippavva Sabu Ajatarav',
      },
    ],
    wellWishersHeadingKn: 'ತಮ್ಮ ಸುಖಾಗಮನ ಬಯಸುವವರು',
    wellWishersHeadingEn: 'With Love & Warm Invitation From',
    wellWishersLeft: [
      {
        nameKn: 'ಶ್ರೀಮತಿ ಉಜ್ವಲಾ ಯಶವಂತ ಅಜಟರಾವ',
        nameEn: 'Smt. Ujwala Yashavant Ajatarav',
      },
      {
        nameKn: 'ಶ್ರೀಮತಿ ರಾಣಿವ್ವಾ ಬಂಡು ಅಜಟರಾವ',
        nameEn: 'Smt. Ranivva Bandu Ajatarav',
      },
      {
        nameKn: 'ಶ್ರೀಮತಿ ಶೋಭಾ ಪರಶುರಾಮ ಹೊನಕಾಂಡೆ',
        nameEn: 'Smt. Shobha Parashuram Honakande',
      },
      {
        nameKn: 'ಶ್ರೀಮತಿ ಸಂಗೀತಾ ಆನಂದ ಹೊನಕಾಂಡೆ',
        nameEn: 'Smt. Sangeeta Ananda Honakande',
      },
      {
        nameKn: 'ಶ್ರೀಮತಿ ಪ್ರೀಯಾ ವಿಠೋಬಾ ಹೊನಕಾಂಡೆ',
        nameEn: 'Smt. Priya Vithoba Honakande',
        roleOrTitle: 'Teacher',
      },
    ],
    wellWishersRight: [
      {
        nameKn: 'ಶ್ರೀ ಯಶವಂತ ಶ್ರೀಕಾಂತ ಅಜಟರಾವ',
        nameEn: 'Sri Yashavant Shrikant Ajatarav',
      },
      {
        nameKn: 'ಶ್ರೀ ಬಂಡು ಸಾಬು ಅಜಟರಾವ',
        nameEn: 'Sri Bandu Sabu Ajatarav',
      },
      {
        nameKn: 'ಶ್ರೀ ಪರಶುರಾಮ ಸದಾಶಿವ ಹೊನಕಾಂಡೆ',
        nameEn: 'Sri Parashuram Sadashiva Honakande',
      },
      {
        nameKn: 'ಶ್ರೀ ಆನಂದ ಸದಾಶಿವ ಹೊನಕಾಂಡೆ',
        nameEn: 'Sri Ananda Sadashiva Honakande',
      },
      {
        nameKn: 'ಶ್ರೀ ವಿಠೋಬಾ ಸದಾಶಿವ ಹೊನಕಾಂಡೆ',
        nameEn: 'Sri Vithoba Sadashiva Honakande',
        roleOrTitle: 'Asst. Director, Minority Welfare Department, Bangalore',
      },
    ],
    featuredRelative: {
      nameKn: 'ಕು. ರಾಜು ಶ್ರೀಕಾಂತ ಅಜಟರಾವ',
      nameEn: 'Ku. Raju Shrikant Ajatarav',
      roleOrTitle: 'Police Dept.',
    },
    extendedFamiliesKn:
      'ಅಜಟರಾವ, ಕಟ್ಟಿಮನಿ, ಹೊನಕಾಂಡೆ, ಮರಾಠೆ, ಗೋಡಿಹಾಳ ಬಂಧುಗಳು ಮತ್ತು ಸಮಸ್ತ ಕೋಹಳ್ಳಿ ಗ್ರಾಮದ ಗುರು-ಹಿರಿಯರು ಹಾಗೂ ಆಪ್ತಮಿತ್ರರು',
    extendedFamiliesEn:
      'Ajatarav, Kattimani, Honakande, Marathe, Godihala relatives, and all respected elders and dear friends of Kohalli village',
    childrenInvites: [
      {
        promptKn: 'ನಮ್ಮ ಚಿಕ್ಕಪ್ಪನ ಮದುವೆಗೆ ತಪ್ಪದೇ ಬನ್ನಿ....',
        promptEn: "Please do come to our Chikkappa's wedding....",
        namesKn: 'ಯೋಗ್ಯಶ್ರೀ, ಸಾಮ್ಯಶ್ರೀ, ಸೌಜನ್ಯ',
        namesEn: 'Yogyashree, Samyashree, Soujanya',
      },
      {
        promptKn: 'ನಮ್ಮ ಮಾವನ ಮದುವೆಗೆ ತಪ್ಪದೇ ಬನ್ನಿ....',
        promptEn: "Please do come to our Mava's wedding....",
        namesKn: 'ಪೂಜಾ, ಭಾಗ್ಯಶ್ರೀ, ಆಕಾಶ, ಗಜಾನಂದ, ಸಜೀವ, ಸಾಂಜು, ಪ್ರಣವ',
        namesEn: 'Pooja, Bhagyashree, Akash, Gajananda, Sajeeva, Sanju, Pranav',
      },
    ],
  },

  gallery: {
    headingKn: 'ನಮ್ಮ ಸುಂದರ ಕ್ಷಣಗಳು',
    headingEn: 'Our Beautiful Moments',
    subtitleKn: 'ವಧು-ವರರ ಹಾಗೂ ಕುಟುಂಬದ ಮಧುರ ನೆನಪುಗಳು (ಫೋಟೋಗಳನ್ನು weddingConfig.ts ನಲ್ಲಿ ಸೇರಿಸಬಹುದು)',
    subtitleEn: 'Cherished moments of the couple and families (swap placeholders in weddingConfig.ts)',
    items: [
      {
        id: 'couple-portrait',
        category: 'couple',
        titleKn: 'ಸಂಜೀವ ♥ ಕಾವೇರಿ',
        titleEn: 'Sanjeev & Kaveri',
        captionKn: 'ಶುಭ ವಿವಾಹ ಜೋಡಿ — ನಿಜವಾದ ಫೋಟೋ ಇಲ್ಲಿ ಸೇರಿಸಿ',
        captionEn: 'Couple Portrait — Replace with couple photograph',
        imageUrl: '',
        aspect: 'portrait',
      },
      {
        id: 'engagement-ceremony',
        category: 'engagement',
        titleKn: 'ನಿಶ್ಚಿತಾರ್ಥ ಸಮಾರಂಭ',
        titleEn: 'Engagement Ceremony',
        captionKn: 'ವಧು-ವರರ ನಿಶ್ಚಿತಾರ್ಥದ ಮಧುರ ಕ್ಷಣ',
        captionEn: 'Sacred Engagement Moment — Replace in config',
        imageUrl: '',
        aspect: 'landscape',
      },
      {
        id: 'pre-wedding-1',
        category: 'pre-wedding',
        titleKn: 'ಪ್ರೀ-ವೆಡ್ಡಿಂಗ್ ಕ್ಷಣಗಳು',
        titleEn: 'Pre-Wedding Memories',
        captionKn: 'ಹೊಸ ಬದುಕಿನ ಪಯಣದ ಸುಂದರ ಕ್ಷಣಗಳು',
        captionEn: 'Pre-Wedding Portrait — Replace in config',
        imageUrl: '',
        aspect: 'square',
      },
      {
        id: 'family-blessings',
        category: 'family',
        titleKn: 'ಅಜಟರಾವ ಮತ್ತು ಕಟ್ಟಿಮನಿ ಕುಟುಂಬ',
        titleEn: 'Ajatarav & Kattimani Families',
        captionKn: 'ಹಿರಿಯರ ಆಶೀರ್ವಾದ ಹಾಗೂ ಕುಟುಂಬ ಸಂಭ್ರಮ',
        captionEn: 'Family Gathering — Replace in config',
        imageUrl: '',
        aspect: 'landscape',
      },
      {
        id: 'haldi-kumkum',
        category: 'pre-wedding',
        titleKn: 'ಅರಿಶಿನ ಕುಂಕುಮ ಸಂಪ್ರದಾಯ',
        titleEn: 'Traditional Haldi & Kumkum',
        captionKn: 'ಕರ್ನಾಟಕದ ಸಾಂಪ್ರದಾಯಿಕ ಶುಭ ಶಾಸ್ತ್ರ',
        captionEn: 'Traditional Ritual — Replace in config',
        imageUrl: '',
        aspect: 'portrait',
      },
      {
        id: 'couple-smile',
        category: 'couple',
        titleKn: 'ಪ್ರೀತಿಯ ಬಂಧನ',
        titleEn: 'A Bond of Love & Grace',
        captionKn: 'ಸಹಜೀವನದ ಶುಭಾರಂಭ',
        captionEn: 'Together Forever — Replace in config',
        imageUrl: '',
        aspect: 'square',
      },
    ],
  },

  rsvp: {
    headingKn: 'ನಿಮ್ಮ ಆಗಮನವನ್ನು ಹಾರೈಸುತ್ತೇವೆ',
    headingEn: 'We Look Forward to Celebrating With You',
    subtitleKn: 'ದಯವಿಟ್ಟು ನಿಮ್ಮ ಹಾಜರಾತಿಯನ್ನು ತಿಳಿಸಿ, ವಧು-ವರರನ್ನು ಆಶೀರ್ವದಿಸಿ.',
    subtitleEn: 'Kindly confirm your presence and share your blessings with the couple.',
    // EDITABLE PLACEHOLDER: Enter WhatsApp number with country code (no '+'), e.g. '919876543210'
    whatsappNumber: '',
    whatsappRecipientLabelKn: 'ಅಜಟರಾವ ಕುಟುಂಬ (WhatsApp)',
    whatsappRecipientLabelEn: 'Ajatarav Family (WhatsApp)',
    // Optional backend POST endpoint. Keep empty if using WhatsApp-only RSVP.
    backendEndpoint: '',
    maxGuests: 12,
  },

  audio: {
    enabled: true,
    // EDITABLE PLACEHOLDER: Place a royalty-free .mp3/.wav in public/audio/ and set '/audio/mangala-vadya.mp3'.
    // When empty, a gentle Web Audio API traditional Bhupali/Kalyani veena-flute synthesizer plays on user click.
    src: '',
    titleKn: 'ಮಂಗಳ ವಾದ್ಯ — ವೀಣೆ & ನಾದಸ್ವರ',
    titleEn: 'Traditional Mangala Instrumental',
    subtitleKn: 'ಭೂಪಾಲಿ ರಾಗದ ಮೃದು ನಾದ',
    subtitleEn: 'Soft Traditional Raga Melody',
  },

  seo: {
    title: 'ಸಂಜೀವ ♥ ಕಾವೇರಿ | ಶುಭ ವಿವಾಹ ಆಮಂತ್ರಣ — Sanjeev & Kaveri Wedding',
    description:
      'ಚಿ|| ಸಂಜೀವ (M.Com., KSET) ಮತ್ತು ಚಿ||ಕುಂ||ಸೌ||ಕಾಂ|| ಕಾವೇರಿ (M.Com.) ಶುಭ ವಿವಾಹ ಆಮಂತ್ರಣ. ದಿನಾಂಕ: 13 ಡಿಸೆಂಬರ್ 2026, ಬೆಳಗ್ಗೆ 12:19ಕ್ಕೆ, ಶ್ರೀ ಅಪ್ಪಯ್ಯಸ್ವಾಮಿ ಮಂಗಳ ಕಾರ್ಯಾಲಯ, ಕೋಹಳ್ಳಿ.',
    shareMessageKn:
      '|| ಶ್ರೀ ಯಲ್ಲಮ್ಮದೇವಿ ಪ್ರಸನ್ನ ||\nಸಪ್ರೇಮ ವಂದನೆಗಳು!\nಚಿ|| ಸಂಜೀವ (M.Com., KSET) ಮತ್ತು ಚಿ||ಕುಂ||ಸೌ||ಕಾಂ|| ಕಾವೇರಿ (M.Com.) ಅವರ ಶುಭ ವಿವಾಹ ಆಮಂತ್ರಣ.\nದಿನಾಂಕ: ರವಿವಾರ, 13-12-2026, ಬೆಳಗ್ಗೆ 12:19 ಘಂಟೆಗೆ\nಸ್ಥಳ: ಶ್ರೀ ಅಪ್ಪಯ್ಯಸ್ವಾಮಿ ಮಂಗಳ ಕಾರ್ಯಾಲಯ, ಕೋಹಳ್ಳಿ (ತಾ|| ಅಥಣಿ, ಜಿ|| ಬೆಳಗಾವಿ)\nತಾವೆಲ್ಲರೂ ಸಹ-ಕುಟುಂಬಿ ಆಗಮಿಸಿ ಆಶೀರ್ವದಿಸಬೇಕಾಗಿ ವಿನಂತಿ.',
    shareMessageEn:
      'Warm Wedding Invitation!\nWith the blessings of elders, we invite you to the wedding of Sanjeev (M.Com., KSET) & Kaveri (M.Com.).\nDate: Sunday, 13 December 2026 at 12:19 PM (Abhijit Lagna)\nVenue: Sri Appayyaswami Mangala Karyalaya, Kohalli, Tq: Athani, Dist: Belagavi.\nPlease bless the couple with your presence:',
  },
};
