import { ApifyClient } from 'apify-client';

const client = new ApifyClient({ token: process.env.APIFY_TOKEN });
const run = await client.actor('abhinav1/business-website-lead-extractor').call({
  websiteUrls: ['https://apify.com', 'https://linear.app'],
  checkContactPages: true,
});

const { items } = await client.dataset(run.defaultDatasetId).listItems();
console.log(`Extracted ${items.length} website lead record(s)`);
console.log(items.slice(0, 5));
