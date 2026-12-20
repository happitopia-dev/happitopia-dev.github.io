# happitopia-dev.github.io
Root GitHub Pages site for app-ads.txt

## Languages

The homepage has one canonical URL, `/`, with English shown first and an optional in-page Japanese switch. App detail, terms, and privacy pages have static English URLs under `/en/apps/` and Japanese URLs under `/ja/apps/`. Keep both app versions in sync, give them self-canonicals and reciprocal hreflang links, and list both in the sitemap. Navigation to the homepage always uses `/`. Former `/apps/` URLs forward to the matching English page and are omitted from the sitemap.

## Search metadata

Add each new official page to `sitemap.xml` and give it its own absolute canonical URL. Each language page is self-canonical and declares both versions using reciprocal hreflang links. List both URLs in the sitemap. Keep app metadata and FAQ answers consistent with the page and the actual release. Do not add placeholder prices, ratings, or Store links. `robots.txt` lists the sitemap and permits public search crawling.
