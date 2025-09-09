export interface Property {
  id: string;
  title: string;
  price: number;
  location: string;
  bedrooms: number;
  bathrooms: number;
  squareFeet: number;
  propertyType: 'house' | 'condo' | 'apartment' | 'townhouse';
  images: string[];
  description: string;
  features: string[];
  coordinates: {
    lat: number;
    lng: number;
  };
  agent: string;
  status: 'for-sale' | 'sold' | 'pending';
  yearBuilt: number;
  lotSize?: string;
  floorPlan?: string;
}

export interface Agent {
  id: string;
  name: string;
  title: string;
  image: string;
  email: string;
  phone: string;
  bio: string;
  specialties: string[];
  propertiesSold: number;
  yearsExperience: number;
}

export interface SearchFilters {
  location: string;
  minPrice: number;
  maxPrice: number;
  propertyType: string;
  bedrooms: number;
  bathrooms: number;
}