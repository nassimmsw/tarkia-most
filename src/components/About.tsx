import { useEffect, useRef } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import './About.css';

const About = () => {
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
            const ghost = document.querySelector('.about-ghost') as HTMLElement;
            if (ghost && sectionRef.current) {
                const offset = y - sectionRef.current.offsetTop;
                ghost.style.transform = `translateY(${offset * 0.12}px)`;
            }
        };

        window.addEventListener('scroll', handleScroll, { passive: true });

        return () => {
            observer.disconnect();
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    return (
        <section ref={sectionRef} className="about-section" role="region" aria-label="About Terkia">
            <div className="about-ghost para-slow" aria-hidden="true">
                TM
            </div>
            <div className="about-content">
                <div className="reveal">
                    <span className="about-eyebrow-tag">{t.about.eyebrow}</span>
                </div>
                <div className="section-title reveal reveal-d1" style={{ color: 'var(--text-dark)' }}>
                    {t.about.title}
                    <br />
                    <span className="accent">{t.about.titleAccent}</span>
                </div>
                <span className="stars reveal reveal-d2" aria-hidden="true">
                    ✦ &nbsp; ✦ &nbsp; ✦
                </span>
                <p className="about-body reveal reveal-d3">
                    {t.about.p1}
                </p>
                <p className="about-body reveal reveal-d4">
                    {t.about.p2}
                </p>
                <p className="about-body reveal reveal-d5">
                    {t.about.p3}
                </p>
                <div className="pill-strip reveal reveal-d6" role="list">
                    <span className="pill" role="listitem" style={{ background: '#FFD6EC', color: '#993556' }}>
                        {t.about.pills.algeria}
                    </span>
                    <span className="pill" role="listitem" style={{ background: 'var(--mint)', color: 'var(--mint-deep)' }}>
                        {t.about.pills.vlogs}
                    </span>
                    <span className="pill" role="listitem" style={{ background: 'var(--peach)', color: '#993C1D' }}>
                        {t.about.pills.food}
                    </span>
                    <span className="pill" role="listitem" style={{ background: 'var(--yellow)', color: '#854F0B' }}>
                        {t.about.pills.lifestyle}
                    </span>
                    <span className="pill" role="listitem" style={{ background: 'var(--purple-light)', color: 'var(--purple)' }}>
                        {t.about.pills.honest}
                    </span>
                    <span className="pill" role="listitem" style={{ background: 'var(--pink-light)', color: '#993556' }}>
                        {t.about.pills.content}
                    </span>
                </div>
            </div>
        </section>
    );
};

export default About;
