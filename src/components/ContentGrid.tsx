import { useEffect } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import './ContentGrid.css';

interface ContentGridProps {
    openSheet: (category: string, emoji: string, description: string) => void;
}

const ContentGrid = ({ openSheet }: ContentGridProps) => {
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

        return () => observer.disconnect();
    }, []);

    const tiles = [
        {
            label: t.content.tiles.dailyLife.label,
            emoji: '📸',
            description: t.content.tiles.dailyLife.description,
            height: '270px',
            className: 'tile-0',
            badge: t.content.tiles.dailyLife.badge,
            delay: 'reveal',
        },
        {
            label: t.content.tiles.food.label,
            emoji: '🍽',
            description: t.content.tiles.food.description,
            height: '175px',
            className: 'tile-1',
            delay: 'reveal reveal-d1',
        },
        {
            label: t.content.tiles.fashion.label,
            emoji: '👗',
            description: t.content.tiles.fashion.description,
            height: '175px',
            className: 'tile-2',
            delay: 'reveal reveal-d1',
        },
        {
            label: t.content.tiles.moments.label,
            emoji: '✨',
            description: t.content.tiles.moments.description,
            height: '260px',
            className: 'tile-3',
            delay: 'reveal reveal-d2',
        },
        {
            label: t.content.tiles.algeria.label,
            emoji: '🇩🇿',
            description: t.content.tiles.algeria.description,
            height: '240px',
            className: 'tile-4',
            delay: 'reveal reveal-d2',
        },
        {
            label: t.content.tiles.bts.label,
            emoji: '🎬',
            description: t.content.tiles.bts.description,
            height: '175px',
            className: 'tile-5',
            delay: 'reveal reveal-d3',
        },
    ];

    const handleClick = (tile: typeof tiles[0]) => {
        openSheet(tile.label, tile.emoji, tile.description);
    };

    const handleKeyDown = (e: React.KeyboardEvent, tile: typeof tiles[0]) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleClick(tile);
        }
    };

    return (
        <section className="content-section" role="region" aria-label="Content portfolio">
            <div className="content-header">
                <div className="section-eyebrow reveal">{t.content.eyebrow}</div>
                <div className="section-title reveal reveal-d1">
                    {t.content.title}
                    <br />
                    <span className="accent">{t.content.titleAccent}</span>
                </div>
            </div>

            <div className="tile-grid">
                {tiles.map((tile, index) => (
                    <div
                        key={index}
                        className={`tile ${tile.className} ${tile.delay}`}
                        style={{ height: tile.height }}
                        onClick={() => handleClick(tile)}
                        onKeyDown={(e) => handleKeyDown(e, tile)}
                        role="button"
                        aria-label={`${tile.label} content`}
                        tabIndex={0}
                    >
                        <div className="tile-overlay"></div>
                        <div className="tile-inner">
                            <div className="tile-label">{tile.label}</div>
                        </div>
                        {tile.badge && <div className="tile-badge">{tile.badge}</div>}
                    </div>
                ))}
            </div>
        </section>
    );
};

export default ContentGrid;
