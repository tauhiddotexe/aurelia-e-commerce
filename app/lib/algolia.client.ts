import {algoliasearch} from 'algoliasearch';

const appId = process.env.PUBLIC_ALGOLIA_APP_ID || '';
const searchKey = process.env.PUBLIC_ALGOLIA_SEARCH_KEY || '';

export const algoliaClient = algoliasearch(appId, searchKey);

export const productsIndex = algoliaClient.initIndex('products');

export interface AlgoliaProduct {
  objectID: string;
  id: string;
  title: string;
  handle: string;
  description: string;
  price: string;
  compareAtPrice?: string;
  currencyCode: string;
  image?: string;
  available: boolean;
  productType: string;
  tags: string[];
  vendor: string;
  collections: string[];
}

export async function searchProducts(query: string, hitsPerPage: number = 20) {
  const results = await productsIndex.search<AlgoliaProduct>(query, {
    hitsPerPage,
    attributesToRetrieve: [
      'title',
      'handle',
      'description',
      'price',
      'compareAtPrice',
      'currencyCode',
      'image',
      'available',
      'productType',
      'collections',
    ],
    attributesToHighlight: ['title', 'description'],
  });
  return results;
}

export async function getFilteredProducts(
  filters: string,
  hitsPerPage: number = 20,
  page: number = 0,
) {
  const results = await productsIndex.search<AlgoliaProduct>('', {
    filters,
    hitsPerPage,
    page,
    attributesToRetrieve: [
      'title',
      'handle',
      'description',
      'price',
      'compareAtPrice',
      'currencyCode',
      'image',
      'available',
      'productType',
      'collections',
    ],
  });
  return results;
}
