const INSTAGRAM_USERNAME = 'terkia_most';
const TIKTOK_USERNAME = 'terkia_mostefai';

const VERIFIED_BASELINE_STATS = {
    instagram: 84.5,
    tiktok: 69.8,
    posts: 207,
};

type InstagramProfileResponse = {
    data?: {
        user?: {
            edge_followed_by?: { count?: number };
            edge_owner_to_timeline_media?: { count?: number };
        };
    };
};

// API endpoint to fetch live social media stats
export default async function handler(_req: Request) {
    try {
        const stats = await fetchSocialStats();

        return new Response(JSON.stringify(stats), {
            status: 200,
            headers: {
                'Content-Type': 'application/json',
                'Access-Control-Allow-Origin': '*',
                'Cache-Control': 's-maxage=300, stale-while-revalidate=300',
            },
        });
    } catch (error) {
        console.error('Failed to fetch stats:', error);

        return new Response(JSON.stringify({ error: 'Failed to fetch stats' }), {
            status: 500,
            headers: {
                'Content-Type': 'application/json',
            },
        });
    }
}

async function fetchSocialStats() {
    const [instagram, tiktok] = await Promise.all([
        fetchInstagramStats(INSTAGRAM_USERNAME),
        fetchTikTokStats(TIKTOK_USERNAME),
    ]);

    const instagramFollowers = useVerifiedBaseline(instagram.followers, VERIFIED_BASELINE_STATS.instagram);
    const tiktokFollowers = useVerifiedBaseline(tiktok.followers, VERIFIED_BASELINE_STATS.tiktok);
    const posts = useVerifiedBaseline(instagram.posts, VERIFIED_BASELINE_STATS.posts, false);

    return {
        instagram: instagramFollowers,
        tiktok: tiktokFollowers,
        posts,
        totalReach: roundToOneDecimal(instagramFollowers + tiktokFollowers),
        lastUpdated: new Date().toISOString(),
    };
}

async function fetchInstagramStats(username: string): Promise<{ followers?: number; posts?: number }> {
    try {
        const apiResponse = await fetch(`https://i.instagram.com/api/v1/users/web_profile_info/?username=${username}`, {
            headers: {
                'Accept-Language': 'en-US,en;q=0.9',
                'User-Agent': browserUserAgent(),
                'X-IG-App-ID': '936619743392459',
            },
        });

        if (apiResponse.ok) {
            const data = await apiResponse.json() as InstagramProfileResponse;
            const user = data?.data?.user;

            return {
                followers: typeof user?.edge_followed_by?.count === 'number'
                    ? roundToOneDecimal(user.edge_followed_by.count / 1000)
                    : undefined,
                posts: typeof user?.edge_owner_to_timeline_media?.count === 'number'
                    ? user.edge_owner_to_timeline_media.count
                    : undefined,
            };
        }

        const pageResponse = await fetch(`https://www.instagram.com/${username}/?hl=en`, {
            headers: {
                'Accept-Language': 'en-US,en;q=0.9',
                'User-Agent': browserUserAgent(),
            },
        });

        if (pageResponse.ok) {
            const html = await pageResponse.text();
            const description = extractMetaDescription(html);
            const followers = extractStat(description, /([\d.,]+)\s*([KMB])?\s+Followers/i);
            const posts = extractStat(description, /([\d.,]+)\s*([KMB])?\s+Posts/i, false);

            return { followers, posts };
        }
    } catch (error) {
        console.error('Failed to fetch Instagram stats:', error);
    }

    return {};
}

async function fetchTikTokStats(username: string): Promise<{ followers?: number; posts?: number }> {
    try {
        const response = await fetch(`https://www.tiktok.com/@${username}`, {
            headers: {
                'Accept-Language': 'en-US,en;q=0.9',
                'User-Agent': browserUserAgent(),
            },
        });

        if (response.ok) {
            const html = await response.text();
            const decodedHtml = decodeHtmlEntities(html);
            const followers = extractJsonNumber(decodedHtml, /"followerCount"\s*:\s*(\d+)/);
            const posts = extractJsonNumber(decodedHtml, /"videoCount"\s*:\s*(\d+)/);

            return {
                followers: followers ? roundToOneDecimal(followers / 1000) : undefined,
                posts,
            };
        }
    } catch (error) {
        console.error('Failed to fetch TikTok stats:', error);
    }

    return {};
}

function extractMetaDescription(html: string) {
    const match = html.match(/<meta\s+(?:name|property)=["'](?:description|og:description)["']\s+content=["']([^"']+)["']/i)
        ?? html.match(/<meta\s+content=["']([^"']+)["']\s+(?:name|property)=["'](?:description|og:description)["']/i);

    return match ? decodeHtmlEntities(match[1]) : '';
}

function extractStat(text: string, pattern: RegExp, returnThousands = true) {
    const match = text.match(pattern);

    if (!match) return undefined;

    const value = parseCompactNumber(match[1], match[2]);

    return returnThousands ? roundToOneDecimal(value / 1000) : Math.round(value);
}

function extractJsonNumber(text: string, pattern: RegExp) {
    const match = text.match(pattern);

    return match ? Number(match[1]) : undefined;
}

function parseCompactNumber(value: string, suffix?: string) {
    const normalizedValue = Number(value.replace(/,/g, ''));
    const multiplier = suffix?.toUpperCase() === 'B' ? 1_000_000_000
        : suffix?.toUpperCase() === 'M' ? 1_000_000
            : suffix?.toUpperCase() === 'K' ? 1_000
                : 1;

    return normalizedValue * multiplier;
}

function roundToOneDecimal(value: number) {
    return Math.round(value * 10) / 10;
}

function useVerifiedBaseline(value: number | undefined, baseline: number, round = true) {
    const nextValue = Math.max(value ?? baseline, baseline);

    return round ? roundToOneDecimal(nextValue) : Math.round(nextValue);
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
