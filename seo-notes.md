# Organic search (no social)

## What is already in place

- One page per collection per language, with canonical, hreflang, meta description and Product/Breadcrumb structured data.
- A dedicated `/en/collections/` hub with all six collections and a CollectionPage/ItemList schema.
- A gallery at `/<lang>/gallery/` for all five languages, with all 25 prints, collection filters and a lightbox.
- Four English journal articles: minimalist wall art, printing at home, neutral bedroom decor and Japandi wall art.
- Internal links from the journal articles to the relevant collections and the hub.
- `sitemap.xml` with 43 URLs and `robots.txt`.

## Start here

1. Google Search Console:
   - Add a URL-prefix property for `https://digitix-blue.vercel.app/` (or the custom domain if one is used).
   - Verify with an HTML tag or DNS. The verification tag can be added to `index.html` when you have the code.
   - Submit `https://digitix-blue.vercel.app/sitemap.xml`.
   - Use URL Inspection → Request indexing for the home, `/en/collections/`, `/en/gallery/`, the six `/en/collections/<slug>/` pages and the four journal articles.
2. Bing Webmaster Tools:
   - Add the site. You can import it from Google Search Console or submit the same sitemap.
3. Check that the pages return 200 and are not `noindex`.

## Keyword targets

- minimalist wall art, digital wall art prints, printable wall art
- wall art prints for living room / bedroom / neutral bedroom
- Japandi wall art, minimalist wall art ideas
- how to print wall art at home, wall art size guide
- the collection names: Moon & Mountain, Violet Nebula, Wet Forest, Wild Life, The Wedding Dress, Flowers

## Realistic expectations

This is a new site with limited authority. Organic search is free but not instant: expect impressions after some weeks and meaningful traffic over several months. I cannot promise a specific number of visitors. The useful sequence is: submit and index → watch Search Console queries/position → improve the pages that get impressions → add content that matches the searches.

## Track and improve

- Search Console: queries, pages, impressions, clicks, average position.
- Vercel Analytics: visitors, pages, referrers, countries (after consent).
- Newsletter: subscribers and which collection/landing page brings them.
- Add content only where it matches a real search or a customer question; update the hub and internal links when a new collection arrives.
- Legitimate off-site sources: guest posts, craft/print directories, niche blogs and communities where the site is genuinely relevant. Avoid spammy link schemes.

## Next step

Send me the Search Console query data after a few weeks, or tell me which pages get impressions but few clicks; I can improve the titles, intros, internal links and add the matching content.
