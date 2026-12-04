export interface Listing {
  id: string;
  title: string;
  description: string | null;
  tags: string[];
  media: Media[];
  created: string;
  updated: string;
  endsAt: string;
  seller: {
    name: string;
    email: string;
    avatar: Media[];
  };
  bids?: Bid[];
  _count: {
    bids: number;
  };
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
