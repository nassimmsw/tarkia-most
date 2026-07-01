import { useEffect, useState } from 'react';
import './App.css';
import { LanguageProvider, useLanguage } from './i18n/LanguageContext';
import Hero from './components/Hero';
import Ticker from './components/Ticker';
import Stats from './components/Stats';
import About from './components/About';
import ContentGrid from './components/ContentGrid';
import FeaturedPins from './components/FeaturedPins';
import Collabs from './components/Collabs';
import Connect from './components/Connect';
import BottomSheet from './components/BottomSheet';
import ProgressBar from './components/ProgressBar';
import BackToTop from './components/BackToTop';
import LanguageSwitcher from './components/LanguageSwitcher';

interface SheetData {
  category: string;
  emoji: string;
  description: string;
}

function AppContent() {
  const [sheetOpen, setSheetOpen] = useState(false);
  const [sheetData, setSheetData] = useState<SheetData>({
    category: '',
    emoji: '',
    description: ''
  });
  const { language } = useLanguage();

  useEffect(() => {
    // Set direction based on language
    document.documentElement.setAttribute('dir', language === 'ar' ? 'rtl' : 'ltr');
  }, [language]);

  const openSheet = (category: string, emoji: string, description: string) => {
    setSheetData({ category, emoji, description });
    setSheetOpen(true);
    document.body.style.overflow = 'hidden';
    if (navigator.vibrate) navigator.vibrate(8);
  };

  const closeSheet = () => {
    setSheetOpen(false);
    document.body.style.overflow = '';
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeSheet();
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="site-wrap">
      <ProgressBar />
      <BackToTop />
      <LanguageSwitcher />

      <Hero />
      <Ticker type="ticker1" />
      <Stats />
      <Ticker type="ticker2" />
      <About />
      <ContentGrid openSheet={openSheet} />
      <FeaturedPins />
      <Ticker type="ticker3" reverse />
      <Collabs />
      <Connect />

      <BottomSheet
        isOpen={sheetOpen}
        onClose={closeSheet}
        category={sheetData.category}
        emoji={sheetData.emoji}
        description={sheetData.description}
      />
    </div>
  );
}

function App() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
}

export default App;
