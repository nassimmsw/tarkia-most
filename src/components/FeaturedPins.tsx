import { useEffect, useState } from 'react';
import type { CSSProperties } from 'react';
import './FeaturedPins.css';

type SocialVideo = {
    id: string;
    platform: 'instagram' | 'tiktok';
    platformLabel: string;
    label: string;
    title: string;
    description: string;
    href: string;
    thumbnailUrl?: string;
    tone: 'pink' | 'dark' | 'mint' | 'yellow';
    fetchedFromPlatform: boolean;
};

type VideosResponse = {
    videos: SocialVideo[];
    lastUpdated: string;
};

const fallbackVideos: SocialVideo[] = [
    {
        id: 'instagram-reels',
        platform: 'instagram',
        platformLabel: 'Instagram Reels',
        label: 'Latest from profile',
        title: 'Watch the newest Instagram sketches',
        description: 'Tap through to the latest reels and short sketches on Instagram.',
        href: 'https://www.instagram.com/terkia_most/reels/',
        thumbnailUrl: '/profilepic.jpg',
        tone: 'pink',
        fetchedFromPlatform: false,
    },
    {
        id: 'tiktok-profile',
        platform: 'tiktok',
        platformLabel: 'TikTok',
        label: 'Latest from profile',
        title: 'Watch the newest TikTok sketches',
        description: 'Tap through to the latest videos and comedy moments on TikTok.',
        href: 'https://www.tiktok.com/@terkia_mostefai?is_from_webapp=1&sender_device=pc',
        thumbnailUrl: '/profilepic.jpg',
        tone: 'dark',
        fetchedFromPlatform: false,
    },
];

const FeaturedPins = () => {
    const [videos, setVideos] = useState<SocialVideo[]>(fallbackVideos);
    const [isLoading, setIsLoading] = useState(false);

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
    }, [videos]);

    useEffect(() => {
        const fetchVideos = async () => {
            setIsLoading(true);

            try {
                const response = await fetch(`/api/videos?ts=${Date.now()}`, {
                    cache: 'no-store',
                });

                if (!response.ok) {
                    throw new Error(`Videos request failed with status ${response.status}`);
                }

                const data = await response.json() as VideosResponse;
                if (data.videos.length > 0) setVideos(data.videos);
            } catch (error) {
                console.error('Failed to fetch social videos:', error);
            } finally {
                setIsLoading(false);
            }
        };

        fetchVideos();

        const interval = setInterval(fetchVideos, 5 * 60 * 1000);

        return () => clearInterval(interval);
    }, []);

    const spotlightVideo = videos[0] ?? fallbackVideos[0];

    return (
        <section className="featured-pins" role="region" aria-label="Pinned Reels and TikToks">
            <div className="pins-heading">
                <div className="section-eyebrow reveal">
                    pinned reels + tiktoks
                    {isLoading && <span className="pins-loading"> loading</span>}
                </div>
                <div className="section-title reveal reveal-d1">
                    Sketches with
                    <br />
                    <span className="accent">replay energy.</span>
                </div>
            </div>

            <div
                className="pin-spotlight reveal reveal-d2"
                style={{ '--spotlight-image': `url('${spotlightVideo.thumbnailUrl ?? '/profilepic.jpg'}')` } as CSSProperties}
            >
                <div className="spotlight-copy">
                    <span className="spotlight-kicker">{spotlightVideo.platformLabel}</span>
                    <h2>{spotlightVideo.title}</h2>
                </div>
                <a
                    className="spotlight-link"
                    href={spotlightVideo.href}
                    target="_blank"
                    rel="noopener"
                    aria-label={`Open ${spotlightVideo.platformLabel}`}
                >
                    Watch
                </a>
            </div>

            <div className="pin-grid">
                {videos.map((video, index) => (
                    <a
                        className={`pin-card ${video.tone} reveal reveal-d${Math.min(index + 2, 6)}`}
                        href={video.href}
                        target="_blank"
                        rel="noopener"
                        key={`${video.platform}-${video.id}`}
                        aria-label={`${video.platformLabel}: ${video.title}`}
                    >
                        <div className="pin-media">
                            <img
                                src={video.thumbnailUrl ?? '/profilepic.jpg'}
                                alt=""
                                onError={(event) => {
                                    event.currentTarget.src = '/profilepic.jpg';
                                }}
                            />
                            <span className="pin-play" aria-hidden="true">
                                {video.fetchedFromPlatform ? 'Video' : 'Profile'}
                            </span>
                        </div>
                        <div className="pin-copy">
                            <div className="pin-meta">
                                <span>{video.platformLabel}</span>
                                <span>{video.label}</span>
                            </div>
                            <h3>{video.title}</h3>
                            <p>{video.description}</p>
                        </div>
                    </a>
                ))}
            </div>
        </section>
    );
};

export default FeaturedPins;
