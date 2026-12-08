import type { Bid, Listing, Media } from './listing.ts';

export interface Profile {
  name: string;
  email: string;
  bio: string | null;
  avatar: Media;
  banner: Media;
  credits: number;
  _count: {
    listings: number;
    wins: number;
  };
  listings?: Listing[];
  wins?: Listing[];
}

export interface ProfileBid extends Bid {
  listing?: Listing;
}

export interface UpdateProfileBody {
  bio?: string;
  avatar?: { url: string; alt?: string };
  banner?: { url: string; alt?: string };
}
