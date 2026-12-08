import { get } from './apiClient.ts';
import { LISTINGS_URL } from '../constants.ts';
import type { Listing } from '../types/listing.ts';
import type { ApiResponse } from '../types/api.ts';

export function getAllListings(page: number, limit: number, tag?: string) {
  const params = new URLSearchParams({
    page: String(page),
    limit: String(limit),
    _bids: 'true',
    _active: 'true',
  });

  if (tag) {
    params.set('_tag', tag);
  }
  return get<ApiResponse<Listing[]>>(LISTINGS_URL + `?${params}`);
}

export function getCarouselListings(limit: number) {
  return get<ApiResponse<Listing[]>>(
    LISTINGS_URL + `?_active=true&sort=endsAt&sortOrder=asc&limit=${limit}`,
  );
}

export function searchListings(query: string) {
  const searchParams = new URLSearchParams({ q: query });
  return get<ApiResponse<Listing[]>>(`${LISTINGS_URL}/search?${searchParams}`);
}
