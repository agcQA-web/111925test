export interface Property {
  id: string;
  title: string;
  location: string;
  pricePerNight: number;
  rating: number;
  reviewCount: number;
  images: string[];
  isFavorite: boolean;
  category: string;
}

export type FilterCategory = 
  | 'All' 
  | 'Beachfront' 
  | 'Cabins' 
  | 'Trending' 
  | 'Countryside' 
  | 'Amazing Views' 
  | 'Lakefront';
