import { useEffect, useRef } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import './Connect.css';

const Connect = () => {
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
            const ghost = document.querySelector('.connect-ghost') as HTMLElement;
            if (ghost && sectionRef.current) {
                const offset = y - sectionRef.current.offsetTop;
                ghost.style.transform = `translateY(${offset * 0.08}px)`;
            }
        };

        window.addEventListener('scroll', handleScroll, { passive: true });

        return () => {
            observer.disconnect();
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    return (
        <section ref={sectionRef} className="connect-section" role="region" aria-label="Connect with Terkia">
            <div className="connect-ghost" aria-hidden="true">
                @TERKIA
            </div>
            <div style={{ position: 'relative', zIndex: 1 }}>
                <div className="reveal">
                    <div className="section-eyebrow">{t.connect.eyebrow}</div>
                    <div className="section-title" style={{ color: 'var(--text-dark)' }}>
                        {t.connect.title}
                        <br />
                        <span className="accent">{t.connect.titleAccent}</span>
                    </div>
                </div>

                <div className="social-rows">
                    <a
                        className="social-row reveal reveal-d1"
                        href="https://www.instagram.com/terkia_most/"
                        target="_blank"
                        rel="noopener"
                        aria-label="Instagram @terkia_most"
                    >
                        <div className="social-dot" style={{ background: 'var(--pink)' }}></div>
                        <div className="social-info">
                            <span className="social-name">{t.connect.instagram}</span>
                            <span className="social-handle">@terkia_most</span>
                        </div>
                        <span className="social-arrow" aria-hidden="true">
                            →
                        </span>
                    </a>

                    <a
                        className="social-row reveal reveal-d2"
                        href="https://www.tiktok.com/@terkia_mostefai?is_from_webapp=1&sender_device=pc"
                        target="_blank"
                        rel="noopener"
                        aria-label="TikTok @terkia_mostefai"
                    >
                        <div className="social-dot" style={{ background: '#FFB800' }}></div>
                        <div className="social-info">
                            <span className="social-name">{t.connect.tiktok}</span>
                            <span className="social-handle">@terkia_mostefai</span>
                        </div>
                        <span className="social-arrow" aria-hidden="true">
                            →
                        </span>
                    </a>

                    <a
                        className="social-row reveal reveal-d3"
                        href="mailto:mostefaiterkia@gmail.com"
                        aria-label="Email mostefaiterkia@gmail.com"
                    >
                        <div className="social-dot" style={{ background: 'var(--purple)' }}></div>
                        <div className="social-info">
                            <span className="social-name">{t.connect.email}</span>
                            <span className="social-handle">mostefaiterkia@gmail.com</span>
                        </div>
                        <span className="social-arrow" aria-hidden="true">
                            →
                        </span>
                    </a>
                </div>

                <div className="footer">
                    <span className="footer-line1">{t.connect.footer1}</span>
                    <span className="footer-line2">{t.connect.footer2}</span>
                </div>
            </div>
        </section>
    );
};

export default Connect;
