import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import {
  PropertyFilters,
  PropertyListResponse,
  PropertyPayload,
  PropertyResponse,
} from '../models/property.model';

@Injectable({ providedIn: 'root' })
export class PropertyService {
  constructor(private http: HttpClient) {}

  getProperties(filters: PropertyFilters = {}): Observable<PropertyListResponse> {
    let params = new HttpParams();
    if (filters.city) params = params.set('city', filters.city);
    if (filters.minPrice) params = params.set('minPrice', filters.minPrice);
    if (filters.maxPrice) params = params.set('maxPrice', filters.maxPrice);
    if (filters.propertyType) params = params.set('propertyType', filters.propertyType);

    return this.http.get<PropertyListResponse>('/api/properties', { params });
  }

  getMyProperties(): Observable<PropertyListResponse> {
    return this.http.get<PropertyListResponse>('/api/properties/mine');
  }

  getPropertyById(id: string): Observable<PropertyResponse> {
    return this.http.get<PropertyResponse>(`/api/properties/${id}`);
  }

  createProperty(payload: PropertyPayload): Observable<PropertyResponse> {
    return this.http.post<PropertyResponse>('/api/properties', payload);
  }

  updateProperty(id: string, payload: PropertyPayload): Observable<PropertyResponse> {
    return this.http.put<PropertyResponse>(`/api/properties/${id}`, payload);
  }

  deleteProperty(id: string): Observable<{ success: boolean; message: string }> {
    return this.http.delete<{ success: boolean; message: string }>(`/api/properties/${id}`);
  }
}
