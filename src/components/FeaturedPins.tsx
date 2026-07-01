import { useEffect } from 'react';
import './FeaturedPins.css';

const featuredPins = [
    {
        platform: 'Instagram Reel',
        label: 'Pinned sketch',
        title: 'POV character moments',
        description: 'Fast setup, familiar Algerian energy, and a punchline built for replay.',
        href: 'https://www.instagram.com/terkia_most/reels/',
        tone: 'pink',
    },
    {
        platform: 'TikTok',
        label: 'Pinned TikTok',
        title: 'Relatable comedy beats',
        description: 'Short scenes, quick reactions, and the kind of joke people tag friends under.',
        href: 'https://www.tiktok.com/@koukl3',
        tone: 'dark',
    },
    {
        platform: 'Instagram Reel',
        label: 'Series idea',
        title: 'Mini sketch universe',
        description: 'Repeatable characters and situations that make the feed feel like a show.',
        href: 'https://www.instagram.com/terkia_most/reels/',
        tone: 'mint',
    },
    {
        platform: 'TikTok',
        label: 'Pinned TikTok',
        title: 'Trend remix',
        description: 'Trending sounds reshaped into Terkia-style storytelling and expressions.',
        href: 'https://www.tiktok.com/@koukl3',
        tone: 'yellow',
    },
];

const FeaturedPins = () => {
    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) entry.target.classList.add('visible');
                });
            },
            { threshold: 0.12, rootMargin: '-60px 0px' }
        );

        document.querySelectorAll('.featured-pins .reveal').forEach((el) => observer.observe(el));

        return () => observer.disconnect();
    }, []);

    return (
        <section className="featured-pins" role="region" aria-label="Pinned Reels and TikToks">
            <div className="pins-heading">
                <div className="section-eyebrow reveal">pinned reels + tiktoks</div>
                <div className="section-title reveal reveal-d1">
                    Sketches with
                    <br />
                    <span className="accent">replay energy.</span>
                </div>
            </div>

            <div className="pin-spotlight reveal reveal-d2">
                <div className="spotlight-copy">
                    <span className="spotlight-kicker">short-form comedy</span>
                    <h2>Characters, reactions, and everyday situations turned into quick sketches.</h2>
                </div>
                <a
                    className="spotlight-link"
                    href="https://www.instagram.com/terkia_most/reels/"
                    target="_blank"
                    rel="noopener"
                    aria-label="Open Instagram Reels"
                >
                    Reels
                </a>
            </div>

            <div className="pin-grid">
                {featuredPins.map((pin, index) => (
                    <a
                        className={`pin-card ${pin.tone} reveal reveal-d${Math.min(index + 2, 6)}`}
                        href={pin.href}
                        target="_blank"
                        rel="noopener"
                        key={`${pin.platform}-${pin.title}`}
                        aria-label={`${pin.platform}: ${pin.title}`}
                    >
                        <div className="pin-media">
                            <img src="/profilepic.jpg" alt="" />
                            <span className="pin-play" aria-hidden="true">Play</span>
                        </div>
                        <div className="pin-copy">
                            <div className="pin-meta">
                                <span>{pin.platform}</span>
                                <span>{pin.label}</span>
                            </div>
                            <h3>{pin.title}</h3>
                            <p>{pin.description}</p>
                        </div>
                    </a>
                ))}
            </div>
        </section>
    );
};

export default FeaturedPins;
