import { get, post, put, del } from './apiClient.ts';
import { LISTINGS_URL } from '../constants.ts';
import type {
  Listing,
  CreateListing,
  UpdateListing,
} from '../types/listing.ts';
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

export function createListing(body: CreateListing) {
  return post<ApiResponse<Listing>>(`${LISTINGS_URL}`, body);
}

export function updateListing(id: string, body: UpdateListing) {
  return put<ApiResponse<Listing>>(`${LISTINGS_URL}/${id}`, body);
}

export function getListing(id: string) {
  return get<ApiResponse<Listing>>(
    `${LISTINGS_URL}/${id}?_seller=true&_bids=true`,
  );
}

export function deleteListing(id: string) {
  return del<null>(`${LISTINGS_URL}/${id}`);
}

export function placeBid(id: string, amount: number) {
  return post<ApiResponse<Listing>>(`${LISTINGS_URL}/${id}/bids`, { amount });
}
