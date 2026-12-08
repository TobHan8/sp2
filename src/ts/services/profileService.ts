import { get, put } from './apiClient.ts';
import { PROFILES_URL } from '../constants.ts';
import type {
  Profile,
  ProfileBid,
  UpdateProfileBody,
} from '../types/profile.ts';
import type { Listing } from '../types/listing.ts';
import type { ApiResponse } from '../types/api.ts';

export function getProfile(name: string) {
  return get<ApiResponse<Profile>>(`${PROFILES_URL}/${name}`);
}

export function updateProfile(name: string, body: UpdateProfileBody) {
  return put<ApiResponse<Profile>>(`${PROFILES_URL}/${name}`, body);
}

export function getProfileListings(name: string) {
  return get<ApiResponse<Listing[]>>(
    `${PROFILES_URL}/${name}/listings?_bids=true`,
  );
}

export function getProfileBids(name: string) {
  return get<ApiResponse<ProfileBid[]>>(
    `${PROFILES_URL}/${name}/bids?_listings=true`,
  );
}

export function getProfileWins(name: string) {
  return get<ApiResponse<Listing[]>>(`${PROFILES_URL}/${name}/wins`);
}
