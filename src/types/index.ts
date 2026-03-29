export type CardStatus = 'Available' | 'Closed';

export type CardCategory = 'Vintage' | 'Playable' | 'Claim';

export interface PokemonCard {
  id: string;
  name: string;
  image: string;
  price: number;
  language: string;
  category: CardCategory;
  status: CardStatus;
  publish_date: string; // ISO string
  uploaded_by?: string; // Admin who uploaded it
}

export type ClaimStatus = 'active' | 'rejected';

export interface Claim {
  id: string;
  card_id: string;
  user_id?: string;
  name: string;
  username?: string;
  whatsapp: string;
  timestamp: string; // ISO string with high precision
  status?: ClaimStatus; // default to active if undefined
}

export interface Winner {
  cardId: string;
  claimId: string;
}

export interface UserProfile {
  uid: string;
  email: string; // Simulated Google email
  name: string;
  username: string;
  whatsapp: string;
  isAdmin?: boolean;
}
