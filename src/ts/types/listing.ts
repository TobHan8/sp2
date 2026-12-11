export interface Listing {
  id: string;
  title: string;
  description: string | null;
  tags: string[];
  media: Media[];
  created: string;
  updated: string;
  endsAt: string;
  seller?: {
    name: string;
    email: string;
    avatar: Media;
  };
  bids?: Bid[];
  _count: {
    bids: number;
  };
}

export interface CreateListing {
  title: string;
  description: string;
  tags: string[];
  media: Media[];
  endsAt: string;
}

export interface UpdateListing {
  title?: string;
  description?: string;
  tags?: string[];
  media?: Media[];
}

export interface Media {
  url: string;
  alt: string;
}

export interface Bid {
  id: string;
  amount: number;
  bidder: {
    name: string;
    email: string;
  };

  created: string;
}
