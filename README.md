# happitopia-dev.github.io
Root GitHub Pages site for app-ads.txt

## Language switch

The original URLs serve Japanese without JavaScript. Each page’s `<template id="english-content">` holds the matching English content and metadata. Update both versions when changing a page. `assets/language.js` swaps the content without navigating and keeps the preference in browser local storage. Legacy sites may use their own language controls.

## Search metadata

Add each new official page to `sitemap.xml` and give it its own absolute canonical URL. Keep the canonical URL identical when switching languages; Japanese is the static, crawlable default. Keep app metadata and FAQ answers consistent with the page and the actual release. Do not add placeholder prices, ratings, or Store links. `robots.txt` lists the sitemap and permits public search crawling.
