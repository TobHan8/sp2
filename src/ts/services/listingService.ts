import { get } from './apiClient.ts';
import { LISTINGS_URL } from '../constants.ts';
import type { Listing } from '../types/listing.ts';
import type { ApiResponse } from '../types/api.ts';

export function getAllListings(page: number, limit: number) {
  return get<ApiResponse<Listing[]>>(
    LISTINGS_URL + `?page=${page}&limit=${limit}&_bids=true&_active=true`,
  );
}

export function getCarouselListings(limit: number) {
  return get<ApiResponse<Listing[]>>(
    LISTINGS_URL + `?_active=true&sort=endsAt&sortOrder=asc&limit=${limit}`,
  );
}
