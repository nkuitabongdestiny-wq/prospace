import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Observable } from 'rxjs';
import { Property, PropertyPayload, PropertyType, PROPERTY_TYPES } from '../../../core/models/property.model';
import { getErrorMessage } from '../../../core/services/get-error-message';
import { InputField } from '../input-field/input-field';
import { Button } from '../button/button';

interface FormErrors {
  title?: string;
  description?: string;
  price?: string;
  city?: string;
  country?: string;
  propertyType?: string;
}

@Component({
  selector: 'app-property-form',
  standalone: true,
  imports: [FormsModule, InputField, Button],
  templateUrl: './property-form.html',
})
export class PropertyForm implements OnInit {
  @Input() initialValues: Property | null = null;
  @Input() submitLabel = 'Save listing';
  // Parent provides the actual HTTP call (create vs update) — this
  // component only handles validation + submission state, mirroring
  // the React version's onSubmit prop pattern.
  @Input({ required: true }) onSubmitFn!: (payload: PropertyPayload) => Observable<unknown>;

  @Output() saved = new EventEmitter<void>();

  readonly propertyTypes = PROPERTY_TYPES;

  title = '';
  description = '';
  price = '';
  city = '';
  country = '';
  propertyType: PropertyType | '' = '';
  imageUrlsText = '';

  errors: FormErrors = {};
  submitting = false;
  submitError = '';

  ngOnInit(): void {
    if (this.initialValues) {
      this.title = this.initialValues.title;
      this.description = this.initialValues.description;
      this.price = String(this.initialValues.price);
      this.city = this.initialValues.city;
      this.country = this.initialValues.country;
      this.propertyType = this.initialValues.propertyType;
      this.imageUrlsText = (this.initialValues.imageUrls || []).join('\n');
    }
  }

  // Prevents incomplete or malformed data from ever hitting the
  // network — the spec specifically evaluates this as a frontend metric.
  private validate(): boolean {
    const next: FormErrors = {};
    if (!this.title.trim()) next.title = 'Title is required';
    if (!this.description.trim()) next.description = 'Description is required';
    const priceNum = Number(this.price);
    if (this.price === '' || priceNum < 0 || Number.isNaN(priceNum)) {
      next.price = 'Enter a valid, non-negative price';
    }
    if (!this.city.trim()) next.city = 'City is required';
    if (!this.country.trim()) next.country = 'Country is required';
    if (!this.propertyTypes.includes(this.propertyType as PropertyType)) {
      next.propertyType = 'Select a property type';
    }
    this.errors = next;
    return Object.keys(next).length === 0;
  }

  handleSubmit(): void {
    this.submitError = '';
    if (!this.validate()) return;

    const imageUrls = this.imageUrlsText
      .split('\n')
      .map((url) => url.trim())
      .filter(Boolean);

    const payload: PropertyPayload = {
      title: this.title.trim(),
      description: this.description.trim(),
      price: Number(this.price),
      city: this.city.trim(),
      country: this.country.trim(),
      propertyType: this.propertyType,
      imageUrls,
    };

    this.submitting = true;
    this.onSubmitFn(payload).subscribe({
      next: () => {
        this.submitting = false;
        this.saved.emit();
      },
      error: (err) => {
        this.submitting = false;
        this.submitError = getErrorMessage(err);
      },
    });
  }
}
