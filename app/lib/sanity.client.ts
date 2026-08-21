import {createClient} from '@sanity/client';

export const sanityClient = createClient({
  projectId: process.env.PUBLIC_SANITY_PROJECT_ID!,
  dataset: process.env.PUBLIC_SANITY_DATASET || 'production',
  apiVersion: '2026-01-01',
  useCdn: true,
  token: process.env.SANITY_API_READ_TOKEN,
});

export const sanityPreviewClient = createClient({
  projectId: process.env.PUBLIC_SANITY_PROJECT_ID!,
  dataset: process.env.PUBLIC_SANITY_DATASET || 'production',
  apiVersion: '2026-01-01',
  useCdn: false,
  token: process.env.SANITY_API_READ_TOKEN,
});
