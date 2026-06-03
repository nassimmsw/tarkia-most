import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import './Hero.css';

const Hero = () => {
    const heroRef = useRef<HTMLElement>(null);
    const [isLoaded, setIsLoaded] = useState(false);
    const { t } = useLanguage();

    useEffect(() => {
        // Trigger animations after component mounts
        setTimeout(() => setIsLoaded(true), 100);

        const handleScroll = () => {
            const y = window.scrollY;
            const slowEls = document.querySelectorAll('.para-slow');
            const medEls = document.querySelectorAll('.para-med');

            slowEls.forEach((el) => {
                (el as HTMLElement).style.transform = `translateY(${y * 0.08}px)`;
            });

            medEls.forEach((el) => {
                (el as HTMLElement).style.transform = `translateY(${y * -0.06}px)`;
            });
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <section className={`hero ${isLoaded ? 'loaded' : ''}`} ref={heroRef} role="region" aria-label="Hero">
            <div className="blob blob-1 para-slow"></div>
            <div className="blob blob-2 para-slow" style={{ animationDelay: '-2s' }}></div>
            <div className="blob blob-3 para-slow" style={{ animationDelay: '-4s' }}></div>

            <div className="sticker sticker-1 hero-sticker">{t.hero.stickers.algeria}</div>
            <div className="sticker sticker-2 hero-sticker" style={{ background: 'var(--mint)', color: 'var(--mint-deep)' }}>
                {t.hero.stickers.lifestyle}
            </div>
            <div className="sticker sticker-3 hero-sticker" style={{ background: '#fff', color: 'var(--pink)' }}>
                {t.hero.stickers.creator}
            </div>
            <div className="sticker sticker-4 hero-sticker" style={{ background: 'var(--purple-light)', color: 'var(--purple)' }}>
                {t.hero.stickers.followers}
            </div>

            <div className="avatar-wrap para-med hero-avatar" style={{ marginBottom: '20px' }}>
                <div className="avatar-inner">
                    <img src="/profilepic.jpg" alt="Terkia Mostefai" />
                </div>
            </div>

            <div className="para-med hero-text" style={{ textAlign: 'center' }}>
                <div className="hero-name">
                    TERKIA
                    <svg className="squiggle" viewBox="0 0 200 10" preserveAspectRatio="none" aria-hidden="true">
                        <path
                            d="M0,5 Q10,0 20,5 Q30,10 40,5 Q50,0 60,5 Q70,10 80,5 Q90,0 100,5 Q110,10 120,5 Q130,0 140,5 Q150,10 160,5 Q170,0 180,5 Q190,10 200,5"
                            fill="none"
                            stroke="var(--yellow)"
                            strokeWidth="3"
                            strokeLinecap="round"
                        />
                    </svg>
                </div>
                <div className="hero-tagline">{t.hero.tagline}</div>
                <div className="hero-role">{t.hero.role}</div>
            </div>

            <div className="scroll-hint" aria-hidden="true">
                {t.hero.scrollHint}
            </div>
        </section>
    );
};

export default Hero;
