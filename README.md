# Business Website Contact, Email & Social Lead Scraper

[![Run on Apify](https://img.shields.io/badge/Run%20on-Apify%20Store-246BF5?logo=apify)](https://apify.com/abhinav1/business-website-lead-extractor)
[![MCP Ready](https://img.shields.io/badge/MCP-AI%20Agent%20Ready-8B5CF6)](https://apify.com/abhinav1/business-website-lead-extractor)

Turn any list of company domains into outreach-ready **B2B contacts** in seconds. Automatically crawls company homepages plus internal `/contact` and `/about` pages to extract **verified corporate emails, phone numbers, metadata, and LinkedIn / X / Instagram / Facebook / YouTube links**.

- **Live Apify Actor:** https://apify.com/abhinav1/business-website-lead-extractor
- **Turnkey 200+ Verified US B2B Lead Packs & Free Outreach Tools:** https://abhinavplp1234-alt.github.io/abhinav-data-portal/
- **Zero-Dependency NPM Client Wrapper:** `npm install business-website-leads-client`

## Quickstart (Node.js)

```bash
npm install apify-client
export APIFY_TOKEN="your_apify_api_token"
node index.js
```

```js
import { ApifyClient } from 'apify-client';

const client = new ApifyClient({ token: process.env.APIFY_TOKEN });
const run = await client.actor('abhinav1/business-website-lead-extractor').call({
  websiteUrls: ['https://apify.com', 'https://linear.app'],
  checkContactPages: true,
});

const { items } = await client.dataset(run.defaultDatasetId).listItems();
console.log(items);
```

## Explore All 5 Actors & US B2B Data Portal
- **[Abhinav Data Systems Portal (200 State × Niche Lists + Free Calculators)](https://abhinavplp1234-alt.github.io/abhinav-data-portal/)**
- [AshbyHQ Jobs & Hiring Companies B2B Lead Extractor](https://apify.com/abhinav1/ashbyhq-jobs-extractor)
- [Substack Creators, Newsletters & Posts Lead Extractor](https://apify.com/abhinav1/substack-leads-extractor)
- [Shopify Store Product & Price Extractor](https://apify.com/abhinav1/shopify-store-product-price-extractor)
- [Local Business Directory & OpenStreetMap Lead Finder](https://apify.com/abhinav1/local-business-osm-lead-finder)
