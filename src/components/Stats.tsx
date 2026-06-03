import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import './Stats.css';

interface StatCardProps {
    platform: string;
    target: number;
    suffix: string;
    label: string;
    className: string;
    delay: string;
}

const StatCard = ({ platform, target, suffix, label, className, delay }: StatCardProps) => {
    const [count, setCount] = useState(0);
    const [hasAnimated, setHasAnimated] = useState(false);
    const cardRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((e) => {
                    if (e.isIntersecting && !hasAnimated) {
                        setTimeout(() => {
                            const duration = 1800;
                            const step = target / (duration / 16);
                            let current = 0;

                            const animate = () => {
                                current = Math.min(current + step, target);
                                setCount(Math.round(current));
                                if (current < target) {
                                    requestAnimationFrame(animate);
                                }
                            };

                            requestAnimationFrame(animate);
                            setHasAnimated(true);
                        }, parseInt(delay));
                    }
                });
            },
            { threshold: 0.3 }
        );

        if (cardRef.current) {
            observer.observe(cardRef.current);
        }

        return () => observer.disconnect();
    }, [target, hasAnimated, delay]);

    return (
        <div ref={cardRef} className={`stat-card ${className} reveal ${delay}`}>
            <div className="stat-platform">{platform}</div>
            <div className="stat-num">
                {count}
                {suffix}
            </div>
            <div className="stat-label">{label}</div>
        </div>
    );
};

const Stats = () => {
    const { t } = useLanguage();

    return (
        <section className="stats-section" role="region" aria-label="Live stats">
            <div className="reveal">
                <div className="section-eyebrow">{t.stats.eyebrow}</div>
                <div className="section-title">
                    {t.stats.title}
                    <br />
                    <span className="accent">{t.stats.titleAccent}</span>
                </div>
                <div className="stats-subtitle">{t.stats.subtitle}</div>
            </div>

            <div className="stats-grid">
                <StatCard
                    platform={t.stats.instagram}
                    target={42}
                    suffix="K"
                    label={t.stats.followers}
                    className="ig"
                    delay="reveal-d1"
                />
                <StatCard
                    platform={t.stats.tiktok}
                    target={18}
                    suffix="K"
                    label={t.stats.followers}
                    className="tt"
                    delay="reveal-d2"
                />
                <StatCard
                    platform={t.stats.posts}
                    target={380}
                    suffix=""
                    label={t.stats.published}
                    className="posts"
                    delay="reveal-d3"
                />
                <StatCard
                    platform={t.stats.totalReach}
                    target={60}
                    suffix="K"
                    label={t.stats.combined}
                    className="reach"
                    delay="reveal-d4"
                />
            </div>
        </section>
    );
};

export default Stats;
