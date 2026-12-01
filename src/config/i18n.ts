import type { LanguageCode } from '../types/wedding';

export interface UILabels {
  nav: {
    home: string;
    details: string;
    families: string;
    venue: string;
    gallery: string;
    rsvp: string;
  };
  envelope: {
    title: string;
    subtitle: string;
    openButton: string;
    openButtonSub: string;
    tapHint: string;
  };
  hero: {
    sonOf: string;
    daughterOf: string;
    saveTheDate: string;
    shareWhatsapp: string;
    scrollDown: string;
  };
  countdown: {
    heading: string;
    subheading: string;
    days: string;
    hours: string;
    minutes: string;
    seconds: string;
    istNote: string;
    completedTitle: string;
    completedSub: string;
  };
  ceremony: {
    sectionTitle: string;
    dateLabel: string;
    timeLabel: string;
    muhurthaLabel: string;
    addToCalendar: string;
  };
  families: {
    sectionTitle: string;
    sectionSubtitle: string;
    groomSide: string;
    brideSide: string;
    eldersLabel: string;
    wellWishersLabel: string;
    invitersLabel: string;
  };
  venue: {
    sectionTitle: string;
    directionsBtn: string;
    openMapsBtn: string;
    mapTitle: string;
    locationNote: string;
  };
  gallery: {
    all: string;
    couple: string;
    engagement: string;
    preWedding: string;
    family: string;
    placeholderTag: string;
    closeLightbox: string;
  };
  rsvp: {
    nameLabel: string;
    namePlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    guestsLabel: string;
    attendanceLabel: string;
    attendYes: string;
    attendNo: string;
    messageLabel: string;
    messagePlaceholder: string;
    submitBtn: string;
    whatsappNote: string;
    whatsappUnconfiguredNote: string;
    previewTitle: string;
    copyMessage: string;
    copied: string;
    submittedLocalNote: string;
    submittedBackendNote: string;
    errors: {
      nameRequired: string;
      phoneInvalid: string;
      guestsInvalid: string;
    };
  };
  music: {
    play: string;
    pause: string;
  };
  footer: {
    shareTitle: string;
    shareButton: string;
    copiedLink: string;
  };
}

export const UI_LABELS: Record<LanguageCode, UILabels> = {
  kn: {
    nav: {
      home: 'ಮುಖಪುಟ',
      details: 'ವಿವಾಹ ವಿವರ',
      families: 'ಕುಟುಂಬ',
      venue: 'ಸ್ಥಳ',
      gallery: 'ಗ್ಯಾಲರಿ',
      rsvp: 'RSVP',
    },
    envelope: {
      title: 'ಮದುವೆಯ ಆಮಂತ್ರಣ',
      subtitle: 'Wedding Invitation',
      openButton: 'ಆಮಂತ್ರಣ ತೆರೆಯಿರಿ',
      openButtonSub: 'Open Invitation',
      tapHint: 'ಮದುವೆಯ ಪತ್ರಿಕೆಯನ್ನು ತೆರೆಯಲು ಒತ್ತಿರಿ',
    },
    hero: {
      sonOf: 'ಸುಪುತ್ರ',
      daughterOf: 'ಸುಪುತ್ರಿ',
      saveTheDate: 'ಶುಭ ವಿವಾಹ ದಿನಾಂಕ',
      shareWhatsapp: 'WhatsApp ನಲ್ಲಿ ಹಂಚಿಕೊಳ್ಳಿ',
      scrollDown: 'ಕೆಳಗೆ ಸ್ಕ್ರೋಲ್ ಮಾಡಿ',
    },
    countdown: {
      heading: 'ಮದುವೆಗೆ ಇನ್ನು',
      subheading: 'Countdown to the Auspicious Muhurtha',
      days: 'ದಿನಗಳು',
      hours: 'ಗಂಟೆಗಳು',
      minutes: 'ನಿಮಿಷಗಳು',
      seconds: 'ಸೆಕೆಂಡುಗಳು',
      istNote: 'ಭಾರತೀಯ ಕಾಲಮಾನ (IST) ಪ್ರಕಾರ',
      completedTitle: 'ನಮ್ಮ ಮದುವೆಯ ಸಂಭ್ರಮಕ್ಕೆ ಧನ್ಯವಾದಗಳು!',
      completedSub: 'Thank you for celebrating our special day.',
    },
    ceremony: {
      sectionTitle: 'ಮದುವೆಯ ಶುಭ ಸಮಾರಂಭ',
      dateLabel: 'ಶುಭ ದಿನಾಂಕ',
      timeLabel: 'ಶುಭ ಮುಹೂರ್ತ',
      muhurthaLabel: 'ಪಂಚಾಂಗ ಮತ್ತು ಲಗ್ನ',
      addToCalendar: 'ಕ್ಯಾಲೆಂಡರ್‌ಗೆ ಸೇರಿಸಿ',
    },
    families: {
      sectionTitle: 'ನಮ್ಮ ಕುಟುಂಬದವರು',
      sectionSubtitle: 'Our Families',
      groomSide: 'ವರನ ಕಡೆಯವರು',
      brideSide: 'ವಧುವಿನ ಕಡೆಯವರು',
      eldersLabel: 'ಹಿರಿಯಾಸೆ',
      wellWishersLabel: 'ತಮ್ಮ ಸುಖಾಗಮನ ಬಯಸುವವರು',
      invitersLabel: 'ತಮ್ಮ ಆಗಮನಾಭಿಲಾಷಿಗಳು',
    },
    venue: {
      sectionTitle: 'ಮದುವೆಯ ಸ್ಥಳ',
      directionsBtn: 'ದಾರಿ ನೋಡಿ (Directions)',
      openMapsBtn: 'Google Maps ನಲ್ಲಿ ತೆರೆಯಿರಿ',
      mapTitle: 'ವಿವಾಹ ಸ್ಥಳದ ನಕ್ಷೆ',
      locationNote: 'ಕೋಹಳ್ಳಿ, ತಾ|| ಅಥಣಿ, ಜಿ|| ಬೆಳಗಾವಿ',
    },
    gallery: {
      all: 'ಎಲ್ಲವೂ',
      couple: 'ಜೋಡಿ',
      engagement: 'ನಿಶ್ಚಿತಾರ್ಥ',
      preWedding: 'ಪ್ರೀ-ವೆಡ್ಡಿಂಗ್',
      family: 'ಕುಟುಂಬ',
      placeholderTag: 'ಫೋಟೋ ಪ್ಲೇಸ್‌ಹೋಲ್ಡರ್',
      closeLightbox: 'ಮುಚ್ಚಿ',
    },
    rsvp: {
      nameLabel: 'ನಿಮ್ಮ ಹೆಸರು',
      namePlaceholder: 'ಉದಾ: ರಮೇಶ್ ಕುಲಕರ್ಣಿ',
      phoneLabel: 'ಮೊಬೈಲ್ ಸಂಖ್ಯೆ',
      phonePlaceholder: '10 ಅಂಕಿಯ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ',
      guestsLabel: 'ಆಗಮಿಸುವವರ ಸಂಖ್ಯೆ',
      attendanceLabel: 'ಹಾಜರಾತಿ ದೃಢೀಕರಣ',
      attendYes: 'ಹೌದು, ಬರುತ್ತೇವೆ',
      attendNo: 'ಮದುವೆಗೆ ಬರಲು ಸಾಧ್ಯವಾಗುವುದಿಲ್ಲ',
      messageLabel: 'ಶುಭಾಶಯ ಸಂದೇಶ (ಐಚ್ಛಿಕ)',
      messagePlaceholder: 'ವಧು-ವರರಿಗೆ ನಿಮ್ಮ ಪ್ರೀತಿಯ ಶುಭಾಶಯಗಳು...',
      submitBtn: 'RSVP ಕಳುಹಿಸಿ',
      whatsappNote: 'ಈ ಫಾರ್ಮ್ ಸಲ್ಲಿಸಿದಾಗ WhatsApp ನಲ್ಲಿ ಸಂದೇಶ ಸಿದ್ಧವಾಗುತ್ತದೆ.',
      whatsappUnconfiguredNote:
        'WhatsApp ಸಂಖ್ಯೆಯನ್ನು weddingConfig.ts ನಲ್ಲಿ ಇನ್ನೂ ಸೇರಿಸಿಲ್ಲ. ಕೆಳಗೆ ಸಂದೇಶದ ಪೂರ್ವವೀಕ್ಷಣೆಯನ್ನು ನೋಡಬಹುದು ಮತ್ತು ಕಾಪಿ ಮಾಡಬಹುದು.',
      previewTitle: 'ಸಿದ್ಧಪಡಿಸಿದ RSVP ಸಂದೇಶ',
      copyMessage: 'ಸಂದೇಶ ಕಾಪಿ ಮಾಡಿ',
      copied: 'ಕಾಪಿ ಆಯಿತು!',
      submittedLocalNote:
        'WhatsApp ಮೂಲಕ ಕಳುಹಿಸಲು ನಿಮ್ಮ RSVP ಸಂದೇಶ ಸಿದ್ಧವಾಗಿದೆ (ಸರ್ವರ್ ಡೇಟಾಬೇಸ್ ಸಂಪರ್ಕಿಸಲಾಗಿಲ್ಲ).',
      submittedBackendNote: 'ನಿಮ್ಮ RSVP ಮಾಹಿತಿಯನ್ನು ಯಶಸ್ವಿಯಾಗಿ ಸಲ್ಲಿಸಲಾಗಿದೆ.',
      errors: {
        nameRequired: 'ದಯವಿಟ್ಟು ನಿಮ್ಮ ಹೆಸರನ್ನು ನಮೂದಿಸಿ.',
        phoneInvalid: 'ದಯವಿಟ್ಟು ಸರಿಯಾದ ಮೊಬೈಲ್ ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿ (ಕನಿಷ್ಠ 10 ಅಂಕಿಗಳು).',
        guestsInvalid: 'ದಯವಿಟ್ಟು ಸರಿಯಾದ ಅತಿಥಿಗಳ ಸಂಖ್ಯೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ.',
      },
    },
    music: {
      play: 'ಮಂಗಳ ವಾದ್ಯ ಆಲಿಸಿ',
      pause: 'ಸಂಗೀತ ನಿಲ್ಲಿಸಿ',
    },
    footer: {
      shareTitle: 'ಈ ಆಮಂತ್ರಣವನ್ನು ಬಂಧು-ಮಿತ್ರರೊಂದಿಗೆ ಹಂಚಿಕೊಳ್ಳಿ',
      shareButton: 'WhatsApp ಮೂಲಕ ಹಂಚಿಕೊಳ್ಳಿ',
      copiedLink: 'ಲಿಂಕ್ ಕಾಪಿ ಆಯಿತು!',
    },
  },
  en: {
    nav: {
      home: 'Home',
      details: 'Ceremony',
      families: 'Families',
      venue: 'Venue',
      gallery: 'Gallery',
      rsvp: 'RSVP',
    },
    envelope: {
      title: 'Wedding Invitation',
      subtitle: 'ಮದುವೆಯ ಆಮಂತ್ರಣ',
      openButton: 'Open Invitation',
      openButtonSub: 'ಆಮಂತ್ರಣ ತೆರೆಯಿರಿ',
      tapHint: 'Tap to unseal and open the wedding card',
    },
    hero: {
      sonOf: 'Beloved Son of',
      daughterOf: 'Beloved Daughter of',
      saveTheDate: 'Auspicious Wedding Date',
      shareWhatsapp: 'Share on WhatsApp',
      scrollDown: 'Scroll to Explore',
    },
    countdown: {
      heading: 'Counting Down to Our Wedding',
      subheading: 'ಮದುವೆಗೆ ಇನ್ನು',
      days: 'Days',
      hours: 'Hours',
      minutes: 'Minutes',
      seconds: 'Seconds',
      istNote: 'Indian Standard Time (IST)',
      completedTitle: 'Thank you for celebrating our special day.',
      completedSub: 'ನಮ್ಮ ಮದುವೆಯ ಸಂಭ್ರಮಕ್ಕೆ ಧನ್ಯವಾದಗಳು!',
    },
    ceremony: {
      sectionTitle: 'The Auspicious Wedding Ceremony',
      dateLabel: 'Wedding Date',
      timeLabel: 'Muhurtha Time',
      muhurthaLabel: 'Panchanga & Lagna',
      addToCalendar: 'Add to Calendar',
    },
    families: {
      sectionTitle: 'Our Families',
      sectionSubtitle: 'ನಮ್ಮ ಕುಟುಂಬದವರು',
      groomSide: "Groom's Family",
      brideSide: "Bride's Family",
      eldersLabel: 'Blessings of Elders (Hiriyase)',
      wellWishersLabel: 'Awaiting Your Warm Presence',
      invitersLabel: 'With Warm Regards From (Hosts)',
    },
    venue: {
      sectionTitle: 'Wedding Venue',
      directionsBtn: 'Get Directions',
      openMapsBtn: 'Open in Google Maps',
      mapTitle: 'Wedding Venue Map',
      locationNote: 'Kohalli, Tq: Athani, Dist: Belagavi, Karnataka',
    },
    gallery: {
      all: 'All',
      couple: 'Couple',
      engagement: 'Engagement',
      preWedding: 'Pre-Wedding',
      family: 'Family',
      placeholderTag: 'Photo Placeholder',
      closeLightbox: 'Close',
    },
    rsvp: {
      nameLabel: 'Guest Name',
      namePlaceholder: 'e.g., Ramesh Kulkarni',
      phoneLabel: 'Mobile Number',
      phonePlaceholder: '10-digit mobile number',
      guestsLabel: 'Number of Guests',
      attendanceLabel: 'Attendance Confirmation',
      attendYes: 'Yes, we will attend',
      attendNo: 'Sorry, we cannot attend',
      messageLabel: 'Blessings & Message (Optional)',
      messagePlaceholder: 'Your warm wishes for the couple...',
      submitBtn: 'Send RSVP',
      whatsappNote: 'Submitting prepares a formatted WhatsApp RSVP message.',
      whatsappUnconfiguredNote:
        'No WhatsApp number is configured yet in weddingConfig.ts. You can still preview and copy your formatted RSVP message below.',
      previewTitle: 'Formatted RSVP Message',
      copyMessage: 'Copy Message',
      copied: 'Copied!',
      submittedLocalNote:
        'Your RSVP message has been prepared for WhatsApp (no backend server is connected).',
      submittedBackendNote: 'Your RSVP has been submitted successfully.',
      errors: {
        nameRequired: 'Please enter your name.',
        phoneInvalid: 'Please enter a valid mobile number (at least 10 digits).',
        guestsInvalid: 'Please enter a valid number of guests.',
      },
    },
    music: {
      play: 'Play Traditional Music',
      pause: 'Pause Music',
    },
    footer: {
      shareTitle: 'Share this invitation with family and friends',
      shareButton: 'Share via WhatsApp',
      copiedLink: 'Link Copied!',
    },
  },
};
