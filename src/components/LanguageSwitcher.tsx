import { useLanguage } from '../i18n/LanguageContext';
import './LanguageSwitcher.css';

const LanguageSwitcher = () => {
    const { language, setLanguage } = useLanguage();

    return (
        <div className="language-switcher">
            <button
                className={`lang-btn ${language === 'en' ? 'active' : ''}`}
                onClick={() => setLanguage('en')}
                aria-label="Switch to English"
            >
                EN
            </button>
            <button
                className={`lang-btn ${language === 'fr' ? 'active' : ''}`}
                onClick={() => setLanguage('fr')}
                aria-label="Passer au français"
            >
                FR
            </button>
            <button
                className={`lang-btn ${language === 'ar' ? 'active' : ''}`}
                onClick={() => setLanguage('ar')}
                aria-label="التبديل إلى العربية"
            >
                AR
            </button>
        </div>
    );
};

export default LanguageSwitcher;
