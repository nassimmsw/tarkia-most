const INSTAGRAM_USERNAME = 'terkia_most';
const TIKTOK_USERNAME = 'terkia_mostefai';

type SocialPlatform = 'instagram' | 'tiktok';

type SocialVideo = {
    id: string;
    platform: SocialPlatform;
    platformLabel: string;
    label: string;
    title: string;
    description: string;
    href: string;
    thumbnailUrl?: string;
    tone: 'pink' | 'dark' | 'mint' | 'yellow';
    fetchedFromPlatform: boolean;
};

type InstagramMediaResponse = {
    data?: Array<{
        id: string;
        caption?: string;
        media_type?: string;
        media_url?: string;
        permalink?: string;
        thumbnail_url?: string;
        timestamp?: string;
    }>;
};

const FALLBACK_VIDEOS: SocialVideo[] = [
    {
        id: 'instagram-reels',
        platform: 'instagram',
        platformLabel: 'Instagram Reels',
        label: 'Latest from profile',
        title: 'Watch the newest Instagram sketches',
        description: 'Tap through to the latest reels and short sketches on Instagram.',
        href: `https://www.instagram.com/${INSTAGRAM_USERNAME}/reels/`,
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
        href: `https://www.tiktok.com/@${TIKTOK_USERNAME}?is_from_webapp=1&sender_device=pc`,
        thumbnailUrl: '/profilepic.jpg',
        tone: 'dark',
        fetchedFromPlatform: false,
    },
];

export default async function handler(_req: Request) {
    try {
        const videos = await fetchSocialVideos();

        return new Response(JSON.stringify({
            videos,
            lastUpdated: new Date().toISOString(),
        }), {
            status: 200,
            headers: {
                'Content-Type': 'application/json',
                'Access-Control-Allow-Origin': '*',
                'Cache-Control': 's-maxage=300, stale-while-revalidate=300',
            },
        });
    } catch (error) {
        console.error('Failed to fetch social videos:', error);

        return new Response(JSON.stringify({
            videos: FALLBACK_VIDEOS,
            lastUpdated: new Date().toISOString(),
        }), {
            status: 200,
            headers: {
                'Content-Type': 'application/json',
                'Access-Control-Allow-Origin': '*',
            },
        });
    }
}

async function fetchSocialVideos() {
    const [instagramVideos, tiktokVideos] = await Promise.all([
        fetchInstagramVideos(),
        fetchTikTokVideos(),
    ]);

    const videos = interleaveVideos(instagramVideos, tiktokVideos).slice(0, 4);

    return videos.length > 0 ? videos : FALLBACK_VIDEOS;
}

async function fetchInstagramVideos(): Promise<SocialVideo[]> {
    const token = getEnv('INSTAGRAM_ACCESS_TOKEN');

    if (!token) return [];

    try {
        const fields = 'id,caption,media_type,media_url,permalink,thumbnail_url,timestamp';
        const response = await fetch(`https://graph.instagram.com/me/media?fields=${fields}&limit=8&access_token=${token}`, {
            headers: {
                'Accept': 'application/json',
                'User-Agent': browserUserAgent(),
            },
        });

        if (!response.ok) return [];

        const data = await response.json() as InstagramMediaResponse;

        return (data.data ?? [])
            .filter((item) => item.media_type === 'VIDEO' && item.permalink)
            .slice(0, 2)
            .map((item, index) => ({
                id: item.id,
                platform: 'instagram',
                platformLabel: 'Instagram Reel',
                label: 'Fetched from Instagram',
                title: captionTitle(item.caption, 'Instagram sketch'),
                description: captionDescription(item.caption, 'Tap to watch this reel directly on Instagram.'),
                href: item.permalink ?? `https://www.instagram.com/${INSTAGRAM_USERNAME}/reels/`,
                thumbnailUrl: item.thumbnail_url ?? item.media_url,
                tone: index % 2 === 0 ? 'pink' : 'mint',
                fetchedFromPlatform: true,
            }));
    } catch (error) {
        console.error('Failed to fetch Instagram videos:', error);
    }

    return [];
}

async function fetchTikTokVideos(): Promise<SocialVideo[]> {
    try {
        const response = await fetch(`https://www.tiktok.com/@${TIKTOK_USERNAME}?lang=en`, {
            headers: {
                'Accept': 'text/html,application/xhtml+xml',
                'Accept-Language': 'en-US,en;q=0.9',
                'User-Agent': browserUserAgent(),
            },
        });

        if (!response.ok) return [];

        const html = decodeHtmlEntities(await response.text());
        const state = extractJsonScript(html, 'SIGI_STATE')
            ?? extractJsonScript(html, '__UNIVERSAL_DATA_FOR_REHYDRATION__');

        if (!state) return [];

        return collectTikTokItems(state)
            .slice(0, 2)
            .map((item, index) => ({
                id: item.id,
                platform: 'tiktok',
                platformLabel: 'TikTok',
                label: 'Fetched from TikTok',
                title: captionTitle(item.desc, 'TikTok sketch'),
                description: captionDescription(item.desc, 'Tap to watch this video directly on TikTok.'),
                href: `https://www.tiktok.com/@${TIKTOK_USERNAME}/video/${item.id}`,
                thumbnailUrl: item.cover,
                tone: index % 2 === 0 ? 'dark' : 'yellow',
                fetchedFromPlatform: true,
            }));
    } catch (error) {
        console.error('Failed to fetch TikTok videos:', error);
    }

    return [];
}

function collectTikTokItems(value: unknown) {
    const items: Array<{ id: string; desc?: string; cover?: string }> = [];
    const seen = new Set<unknown>();

    const visit = (node: unknown) => {
        if (!node || typeof node !== 'object' || seen.has(node) || items.length >= 8) return;

        seen.add(node);

        const record = node as Record<string, unknown>;
        const video = record.video as Record<string, unknown> | undefined;
        const id = typeof record.id === 'string' ? record.id : undefined;
        const cover = firstString(video?.cover, video?.originCover, video?.dynamicCover);

        if (id && cover) {
            items.push({
                id,
                desc: typeof record.desc === 'string' ? record.desc : undefined,
                cover,
            });
        }

        Object.values(record).forEach(visit);
    };

    visit(value);

    return dedupeById(items);
}

function extractJsonScript(html: string, id: string) {
    const escapedId = id.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const match = html.match(new RegExp(`<script[^>]+id=["']${escapedId}["'][^>]*>([\\s\\S]*?)<\\/script>`, 'i'));

    if (!match) return undefined;

    try {
        return JSON.parse(match[1]);
    } catch {
        return undefined;
    }
}

function interleaveVideos(first: SocialVideo[], second: SocialVideo[]) {
    const result: SocialVideo[] = [];
    const longest = Math.max(first.length, second.length);

    for (let index = 0; index < longest; index += 1) {
        if (first[index]) result.push(first[index]);
        if (second[index]) result.push(second[index]);
    }

    return result;
}

function captionTitle(caption: string | undefined, fallback: string) {
    const cleanCaption = caption?.replace(/\s+/g, ' ').trim();

    if (!cleanCaption) return fallback;

    return truncate(cleanCaption.split(/[.!?]/)[0], 58);
}

function captionDescription(caption: string | undefined, fallback: string) {
    const cleanCaption = caption?.replace(/\s+/g, ' ').trim();

    if (!cleanCaption) return fallback;

    return truncate(cleanCaption, 96);
}

function dedupeById<T extends { id: string }>(items: T[]) {
    const seen = new Set<string>();

    return items.filter((item) => {
        if (seen.has(item.id)) return false;
        seen.add(item.id);
        return true;
    });
}

function firstString(...values: unknown[]) {
    return values.find((value): value is string => typeof value === 'string' && value.length > 0);
}

function truncate(value: string, maxLength: number) {
    return value.length > maxLength ? `${value.slice(0, maxLength - 1).trim()}...` : value;
}

function getEnv(name: string) {
    if (typeof process === 'undefined') return undefined;

    return process.env[name];
}

function decodeHtmlEntities(value: string) {
    return value
        .replace(/&quot;/g, '"')
        .replace(/&#34;/g, '"')
        .replace(/&#x2F;/g, '/')
        .replace(/&amp;/g, '&')
        .replace(/&lt;/g, '<')
        .replace(/&gt;/g, '>');
}

function browserUserAgent() {
    return 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0 Safari/537.36';
}
