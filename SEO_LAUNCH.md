# SEO launch notes

The site now has a distinct search title and description for each public page, canonical URLs when a production URL is configured, local business structured data, and generated `robots.txt` and `sitemap.xml` files.

## Before deploying

Set `NEXT_PUBLIC_SITE_URL` in the hosting environment to the final HTTPS origin, with no path. For example:

```text
NEXT_PUBLIC_SITE_URL=https://your-domain.example
```

This value is read at build time. Add it before building the static export so canonical URLs, social sharing URLs, structured data URLs, and the sitemap use the real domain. If it is unset, those absolute-URL fields and the sitemap are omitted rather than pointing search engines at localhost.

The structured data currently identifies the known city and state only. If customers can visit a public business location, add its accurate street address and postal code before launch. Do not publish a private service-area address.

## Search focus

- Home: crane hire in Puttur, crane rental in Puttur, 24/7 crane service.
- Services: construction crane service, building work, heavy lifting, loading and unloading, and pick-and-carry shifting.
- Cranes: 9-ton, 12-ton, and 15-ton cranes for hire in Puttur.
- Work: real crane work and construction photos from Puttur and the nearby service area.
- Contact: phone and WhatsApp enquiries for availability and quotes.

These phrases should appear naturally in useful page copy and headings. Google says it does not use the `keywords` meta tag, and repeating keywords unnaturally can count as keyword stuffing. See the [Google SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide).

## Local marketing steps

1. Claim and verify the Google Business Profile for S.N Crane Service. Keep its business name, phone, service area, and hours consistent with this site. Add current crane and project photos. Google says local visibility mainly depends on relevance, distance, and prominence; accurate profile details help with relevance. See [Google's local ranking guidance](https://support.google.com/business/answer/7091).
2. Once the site is on its final domain, verify it in Google Search Console and submit `/sitemap.xml`.
3. Ask customers for honest reviews after completed work and reply to them. Do not offer discounts or rewards for reviews. See [Google's review guidance](https://support.google.com/business/answer/3474122).
4. Add town-specific pages only for places the business actually serves and only when each page can give useful, distinct information. Do not publish repeated pages that only swap the town name.

Structured data helps search engines understand the business, but Google does not guarantee a special search result from it. See [LocalBusiness structured data guidance](https://developers.google.com/search/docs/appearance/structured-data/local-business).
