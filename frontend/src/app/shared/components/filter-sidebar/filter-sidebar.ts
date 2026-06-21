import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { PropertyFilters, PropertyType, PROPERTY_TYPES } from '../../../core/models/property.model';
import { Button } from '../button/button';

@Component({
  selector: 'app-filter-sidebar',
  standalone: true,
  imports: [FormsModule, Button],
  templateUrl: './filter-sidebar.html',
})
export class FilterSidebar implements OnInit {
  @Input() initialFilters: PropertyFilters = {};
  @Output() apply = new EventEmitter<PropertyFilters>();

  readonly propertyTypes = PROPERTY_TYPES;

  city = '';
  minPrice = '';
  maxPrice = '';
  propertyType: PropertyType | '' = '';

  ngOnInit(): void {
    this.city = this.initialFilters.city ?? '';
    this.minPrice = this.initialFilters.minPrice != null ? String(this.initialFilters.minPrice) : '';
    this.maxPrice = this.initialFilters.maxPrice != null ? String(this.initialFilters.maxPrice) : '';
    this.propertyType = (this.initialFilters.propertyType as PropertyType) ?? '';
  }

  handleApply(): void {
    this.apply.emit({
      city: this.city.trim() || undefined,
      minPrice: this.minPrice || undefined,
      maxPrice: this.maxPrice || undefined,
      propertyType: this.propertyType || undefined,
    });
  }

  handleClear(): void {
    this.city = '';
    this.minPrice = '';
    this.maxPrice = '';
    this.propertyType = '';
    this.apply.emit({});
  }
}
