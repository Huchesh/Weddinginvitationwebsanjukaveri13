import { useEffect, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { weddingConfig } from './config/weddingConfig';
import { THEME_PRESETS, applyThemeToDocument } from './config/themes';
import { UI_LABELS } from './config/i18n';
import type { LanguageCode } from './types/wedding';
import { WeddingEnvelope } from './components/WeddingEnvelope';
import { InvitationReveal } from './components/InvitationReveal';
import { Navbar } from './components/Navbar';
import { WeddingHero } from './components/WeddingHero';
import { CountdownTimer } from './components/CountdownTimer';
import { WeddingDetails } from './components/WeddingDetails';
import { FamilySection } from './components/FamilySection';
import { WeddingVenue } from './components/WeddingVenue';
import { PhotoGallery } from './components/PhotoGallery';
import { RSVPForm } from './components/RSVPForm';
import { MusicPlayer } from './components/MusicPlayer';
import { Footer } from './components/Footer';

export function App() {
  const [isEnvelopeOpen, setIsEnvelopeOpen] = useState(
    !weddingConfig.template.showEnvelopeIntro
  );
  const [language, setLanguage] = useState<LanguageCode>(
    weddingConfig.template.defaultLanguage
  );

  useEffect(() => {
    const theme = THEME_PRESETS[weddingConfig.template.themeId];
    applyThemeToDocument(theme);
    document.title = weddingConfig.seo.title;
    document.documentElement.lang = language;
  }, [language]);

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === 'kn' ? 'en' : 'kn'));
  };

  const labels = UI_LABELS[language];

  return (
    <div className="min-h-screen ivory-paper-surface text-[#4A302C]">
      <AnimatePresence mode="wait">
        {!isEnvelopeOpen ? (
          <WeddingEnvelope
            key="wedding-envelope"
            config={weddingConfig}
            labels={labels}
            language={language}
            onToggleLanguage={toggleLanguage}
            onOpenComplete={() => setIsEnvelopeOpen(true)}
          />
        ) : (
          <InvitationReveal key="invitation-main">
            <Navbar
              config={weddingConfig}
              labels={labels}
              language={language}
              onToggleLanguage={toggleLanguage}
            />
            <main>
              <WeddingHero
                config={weddingConfig}
                labels={labels}
                language={language}
              />
              <CountdownTimer
                config={weddingConfig}
                labels={labels}
                language={language}
              />
              <WeddingDetails
                config={weddingConfig}
                labels={labels}
                language={language}
              />
              <FamilySection
                config={weddingConfig}
                labels={labels}
                language={language}
              />
              <WeddingVenue
                config={weddingConfig}
                labels={labels}
                language={language}
              />
              <PhotoGallery
                config={weddingConfig}
                labels={labels}
                language={language}
              />
              <RSVPForm
                config={weddingConfig}
                labels={labels}
                language={language}
              />
            </main>
            <Footer
              config={weddingConfig}
              labels={labels}
              language={language}
            />
            <MusicPlayer
              config={weddingConfig}
              labels={labels}
              language={language}
            />
          </InvitationReveal>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
