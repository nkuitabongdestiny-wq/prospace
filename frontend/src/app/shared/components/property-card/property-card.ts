import { Component, EventEmitter, Input, Output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Property } from '../../../core/models/property.model';

@Component({
  selector: 'app-property-card',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './property-card.html',
})
export class PropertyCard {
  @Input({ required: true }) property!: Property;
  @Input() showActions = false;

  @Output() edit = new EventEmitter<Property>();
  @Output() delete = new EventEmitter<Property>();

  get coverImage(): string | undefined {
    return this.property.imageUrls?.[0];
  }

  get formattedPrice(): string {
    return new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 }).format(this.property.price);
  }
}
