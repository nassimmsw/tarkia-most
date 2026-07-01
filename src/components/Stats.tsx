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

interface StatsData {
    instagram: number;
    tiktok: number;
    posts: number;
    totalReach: number;
    lastUpdated: string;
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

    // Re-animate when target changes
    useEffect(() => {
        if (hasAnimated && count !== target) {
            const duration = 800;
            const step = (target - count) / (duration / 16);
            let current = count;

            const animate = () => {
                current = step > 0 ? Math.min(current + step, target) : Math.max(current + step, target);
                setCount(Math.round(current));
                if (Math.abs(current - target) > 0.5) {
                    requestAnimationFrame(animate);
                } else {
                    setCount(target);
                }
            };

            requestAnimationFrame(animate);
        }
    }, [target, hasAnimated, count]);

    return (
        <div ref={cardRef} className={`stat-card ${className} reveal ${delay}`}>
            <div className="stat-platform">{platform}</div>
            <div className="stat-num">
                {count % 1 === 0 ? count : count.toFixed(1)}
                {suffix}
            </div>
            <div className="stat-label">{label}</div>
        </div>
    );
};

const Stats = () => {
    const { t } = useLanguage();
    const [stats, setStats] = useState<StatsData>({
        instagram: 84.5,
        tiktok: 69.8,
        posts: 207,
        totalReach: 154.3,
        lastUpdated: new Date().toISOString(),
    });
    const [isLoading, setIsLoading] = useState(false);

    const fetchStats = async () => {
        setIsLoading(true);
        try {
            const response = await fetch(`/api/stats?ts=${Date.now()}`, {
                cache: 'no-store',
            });

            if (!response.ok) {
                throw new Error(`Stats request failed with status ${response.status}`);
            }

            const nextStats = await response.json() as StatsData;
            setStats(nextStats);
        } catch (error) {
            console.error('Failed to fetch stats:', error);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchStats();

        const interval = setInterval(fetchStats, 5 * 60 * 1000);

        return () => clearInterval(interval);
    }, []);

    const formatLastUpdated = () => {
        const date = new Date(stats.lastUpdated);
        const now = new Date();
        const diffMs = now.getTime() - date.getTime();
        const diffMins = Math.floor(diffMs / 60000);

        if (diffMins < 1) return 'Just now';
        if (diffMins < 60) return `${diffMins}m ago`;
        const diffHours = Math.floor(diffMins / 60);
        if (diffHours < 24) return `${diffHours}h ago`;
        return date.toLocaleDateString();
    };

    return (
        <section className="stats-section" role="region" aria-label="Live stats">
            <div className="reveal">
                <div className="section-eyebrow">{t.stats.eyebrow}</div>
                <div className="section-title">
                    {t.stats.title}
                    <br />
                    <span className="accent">{t.stats.titleAccent}</span>
                </div>
                <div className="stats-subtitle">
                    {t.stats.subtitle}
                    {isLoading && <span className="stats-loading"> ⟳</span>}
                    {!isLoading && <span className="stats-updated"> • {formatLastUpdated()}</span>}
                </div>
            </div>

            <div className="stats-grid">
                <StatCard
                    platform={t.stats.instagram}
                    target={stats.instagram}
                    suffix="K"
                    label={t.stats.followers}
                    className="ig"
                    delay="reveal-d1"
                />
                <StatCard
                    platform={t.stats.tiktok}
                    target={stats.tiktok}
                    suffix="K"
                    label={t.stats.followers}
                    className="tt"
                    delay="reveal-d2"
                />
                <StatCard
                    platform={t.stats.posts}
                    target={stats.posts}
                    suffix=""
                    label={t.stats.published}
                    className="posts"
                    delay="reveal-d3"
                />
                <StatCard
                    platform={t.stats.totalReach}
                    target={stats.totalReach}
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
