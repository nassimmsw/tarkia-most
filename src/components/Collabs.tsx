import { useEffect, useRef } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import './Collabs.css';

const Collabs = () => {
    const sectionRef = useRef<HTMLElement>(null);
    const { t } = useLanguage();

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((e) => {
                    if (e.isIntersecting) {
                        e.target.classList.add('visible');
                    }
                });
            },
            { threshold: 0.12, rootMargin: '-60px 0px' }
        );

        document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

        const handleScroll = () => {
            const y = window.scrollY;
            const ghost = document.querySelector('.collabs-ghost') as HTMLElement;
            if (ghost && sectionRef.current) {
                const offset = y - sectionRef.current.offsetTop;
                ghost.style.transform = `translateY(${offset * -0.1}px)`;
            }
        };

        window.addEventListener('scroll', handleScroll, { passive: true });

        return () => {
            observer.disconnect();
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    const handleBookCollab = () => {
        window.location.href = 'mailto:mostefaiterkia@gmail.com';
    };

    return (
        <section ref={sectionRef} className="collabs-section" role="region" aria-label="Brand collaborations">
            <div className="collabs-ghost" aria-hidden="true">
                ×
            </div>
            <div className="reveal">
                <div className="section-eyebrow">{t.collabs.eyebrow}</div>
                <div className="section-title">
                    {t.collabs.title}
                    <br />
                    <span className="accent">{t.collabs.titleAccent}</span>
                </div>
            </div>

            <div style={{ marginTop: '28px' }}>
                <div className="collab-card reveal reveal-d1" role="listitem">
                    <div className="collab-icon">📸</div>
                    <div>
                        <div className="collab-title">{t.collabs.sponsored.title}</div>
                        <div className="collab-sub">{t.collabs.sponsored.sub}</div>
                    </div>
                </div>

                <div className="collab-card reveal reveal-d2" role="listitem">
                    <div className="collab-icon">🎬</div>
                    <div>
                        <div className="collab-title">{t.collabs.video.title}</div>
                        <div className="collab-sub">{t.collabs.video.sub}</div>
                    </div>
                </div>

                <div className="collab-card reveal reveal-d3" role="listitem">
                    <div className="collab-icon">🎤</div>
                    <div>
                        <div className="collab-title">{t.collabs.events.title}</div>
                        <div className="collab-sub">{t.collabs.events.sub}</div>
                    </div>
                </div>
            </div>

            <button
                className="cta-btn reveal reveal-d4"
                onClick={handleBookCollab}
                aria-label="Book a collaboration"
            >
                {t.collabs.ctaBtn}
            </button>

            <button className="ghost-btn reveal reveal-d5">{t.collabs.ghostBtn}</button>
        </section>
    );
};

export default Collabs;
