export type PropertyType = 'Apartment' | 'House' | 'Studio';

export const PROPERTY_TYPES: PropertyType[] = ['Apartment', 'House', 'Studio'];

export interface PropertyOwner {
  _id: string;
  username: string;
  avatarUrl?: string;
}

export interface Property {
  _id: string;
  title: string;
  description: string;
  price: number;
  city: string;
  country: string;
  propertyType: PropertyType;
  imageUrls: string[];
  owner: PropertyOwner | string;
  createdAt: string;
  updatedAt: string;
}

export interface PropertyListResponse {
  success: boolean;
  count: number;
  data: { properties: Property[] };
}

export interface PropertyResponse {
  success: boolean;
  data: { property: Property };
}

export interface PropertyFilters {
  city?: string;
  minPrice?: number | string;
  maxPrice?: number | string;
  propertyType?: PropertyType | '';
}

export interface PropertyPayload {
  title: string;
  description: string;
  price: number;
  city: string;
  country: string;
  propertyType: PropertyType | '';
  imageUrls: string[];
}
