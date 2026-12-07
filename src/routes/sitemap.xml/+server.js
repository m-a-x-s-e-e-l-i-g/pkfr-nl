import { SEO_PAGES, sitemapXml } from '$lib/seo';
import { jamPath } from '$lib/jamEvents';
import { gymList } from '$lib/assets/js/gyms';
import { gymPath } from '$lib/gymDetails';
import { loadJamHistory } from '$lib/server/jamHistory';
import { loadJams } from '$lib/server/jamEvents';
import { loadInternationalJams } from '$lib/server/internationalJams';

export const prerender = false;

export async function GET({ fetch }) {
    try {
        const [dutch, europe, history] = await Promise.allSettled([
            loadJams(),
            loadInternationalJams(fetch),
            loadJamHistory(fetch)
        ]);
        if (
            dutch.status === 'rejected' ||
            europe.status === 'rejected' ||
            history.status === 'rejected' ||
            history.value.unavailableSources.length
        )
            return new Response('Sitemap temporarily unavailable', { status: 503 });
        const paths = [
            ...Object.keys(SEO_PAGES),
            ...gymList.map(gymPath),
            ...history.value.events.map(jamPath),
            ...dutch.value.map(jamPath),
            ...europe.value.map(jamPath)
        ];
        return new Response(sitemapXml(paths), {
            headers: {
                'content-type': 'application/xml; charset=utf-8',
                'cache-control': 'public, max-age=300, s-maxage=300'
            }
        });
    } catch {
        return new Response('Sitemap temporarily unavailable', { status: 503 });
    }
}
