
export interface Destination {
  id: string;
  name: string;
  description: string;
  fullHistory: string;
  image: string;
  category: 'Nature' | 'Spiritual' | 'Heritage' | 'Adventure' | 'Cultural' | 'Wildlife' | 'Religious';
  location: string;
  link?: string;
  coordinates?: { lat: number; lng: number };
}

export interface Artisan {
  id: string;
  name: string;
  craft: string;
  community: string;
  image: string;
  bio: string;
}

export interface ChatMessage {
  role: 'user' | 'model' | 'system';
  text: string;
}

export interface Itinerary {
  id: string;
  duration: number; // in days
  title: string;
  description: string;
  schedule: { day: number; activity: string; details: string }[];
}

export interface CommercialPlace {
  id: string;
  name: string;
  category: 'Cafe' | 'Restaurant' | 'Handicrafts' | 'Market';
  location: string;
  image: string;
  rating: number;
  tags: string[];
}

export interface Accommodation {
  id: string;
  name: string;
  type: 'Hotel' | 'Homestay' | 'Airbnb' | 'Resort';
  category: '3-Star Hotel' | '4-Star Hotel' | '5-Star Hotel' | 'Budget' | 'Luxury' | 'Boutique' | 'Mid-range';
  price: string;
  image: string;
  location: string;
  link: string;
  description: string;
}

export type AppView = 'home' | 'itineraries' | 'marketplace' | 'stays' | 'culture'|'auth';
export type Theme = 'light' | 'dark';
