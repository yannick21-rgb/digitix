# Organic search (no social)

## What is already in place

- One page per collection per language, with canonical, hreflang, meta description and Product/Breadcrumb structured data.
- A dedicated `/en/collections/` hub with all six collections and a CollectionPage/ItemList schema.
- A gallery at `/<lang>/gallery/` for all five languages, with all 25 prints, collection filters and a lightbox.
- Seven English journal articles: minimalist wall art, printing at home, neutral bedroom decor, Japandi wall art, a US living-room guide, a US size guide and a US hanging guide.
- Internal links from the journal articles to the relevant collections and the hub.
- `sitemap.xml` with 46 URLs and `robots.txt`.

## Start here

1. Google Search Console:
   - Add a URL-prefix property for `https://digitix-blue.vercel.app/` (or the custom domain if one is used).
   - Verify with an HTML tag or DNS. If you have the verification code, add `<meta name="google-site-verification" content="CODE">` to `index.html`; otherwise use DNS.
   - Submit `https://digitix-blue.vercel.app/sitemap.xml` under Sitemaps.
   - Use URL Inspection → Request indexing for the home, `/en/collections/`, `/en/gallery/`, the six `/en/collections/<slug>/` pages and the seven journal articles, including the US living-room, size and hanging guides.
   - Open Performance → filter country = United States and the last 3 months. Check queries, pages, impressions, clicks and average position.
   - If there is no data yet, wait a few days and check that the pages return 200, are not `noindex`, and appear in the sitemap.
2. Bing Webmaster Tools:
   - Add the site. You can import it from Google Search Console or submit the same sitemap.
3. Check that the pages return 200 and are not `noindex`.
4. After a few weeks, use the US query data to improve the pages with impressions but few clicks, and add content for queries with no page yet.

## Keyword targets

- minimalist wall art, digital wall art prints, printable wall art
- wall art prints for living room / bedroom / neutral bedroom
- Japandi wall art, minimalist wall art ideas
- how to print wall art at home, wall art size guide, how to hang wall art, wall art for living room, US wall art sizes
- the collection names: Moon & Mountain, Violet Nebula, Wet Forest, Wild Life, The Wedding Dress, Flowers

## Realistic expectations

This is a new site with limited authority. Organic search is free but not instant: expect impressions after some weeks and meaningful traffic over several months. I cannot promise a specific number of visitors. The useful sequence is: submit and index → watch Search Console queries/position → improve the pages that get impressions → add content that matches the searches.

## Track and improve

- Search Console: queries, pages, impressions, clicks, average position.
- Vercel Analytics: visitors, pages, referrers, countries (after consent).
- Newsletter: subscribers and which collection/landing page brings them.
- Add content only where it matches a real search or a customer question; update the hub and internal links when a new collection arrives.
- Legitimate off-site sources: guest posts, craft/print directories, niche blogs and communities where the site is genuinely relevant. Avoid spammy link schemes.

## US focus

- Keep English as the default and use US spelling, inches and USD. Do not redirect visitors by country; it hurts SEO and usability. Let the English pages target US searches.
- In Search Console, filter by country = United States. Look at impressions, clicks, queries and pages. If US impressions are low, add US-specific content and legitimate links. If impressions are high but clicks are low, improve titles/meta descriptions. If there are clicks but no sales, review price, shipping/download explanation and checkout.
- Content: the US living-room guide, the size guide, the hanging guide, frames and printing. Link them to the hub, gallery and collections. Keep adding useful US guides rather than thin pages.
- Outreach: use `US-outreach.md` for 20 personalized pitches to US home/decor blogs, roundups and directories; guest posts or product mentions where relevant. Avoid spam and paid link schemes.
- Paid search: if a small budget becomes available, a Google Ads US search campaign for high-intent keywords (for example "wall art prints", "printable wall art", "minimalist wall art") can test demand faster. Send traffic to the hub or the US guide, not a single collection, and track newsletter signups.
- No country-specific redirect and no fake geo pages; one clear English experience is better for crawling and trust.

## Next step

Send me the Search Console query data after a few weeks, or tell me which pages get impressions but few clicks; I can improve the titles, intros, internal links and add the matching content.
