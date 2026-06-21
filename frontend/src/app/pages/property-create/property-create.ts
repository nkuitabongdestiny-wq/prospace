import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';
import { PropertyService } from '../../core/services/property.service';
import { PropertyPayload } from '../../core/models/property.model';
import { PropertyForm } from '../../shared/components/property-form/property-form';

@Component({
  selector: 'app-property-create',
  standalone: true,
  imports: [PropertyForm],
  templateUrl: './property-create.html',
})
export class PropertyCreate {
  constructor(private propertyService: PropertyService, private router: Router) {}

  // Bound into PropertyForm as onSubmitFn — the form component handles
  // validation/UI state, this page just supplies the actual API call.
  createFn = (payload: PropertyPayload): Observable<unknown> =>
    this.propertyService.createProperty(payload);

  handleSaved(): void {
    this.router.navigate(['/dashboard']);
  }
}
