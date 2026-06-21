import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Observable } from 'rxjs';
import { PropertyService } from '../../core/services/property.service';
import { AuthService } from '../../core/services/auth.service';
import { getErrorMessage } from '../../core/services/get-error-message';
import { Property, PropertyPayload } from '../../core/models/property.model';
import { PropertyForm } from '../../shared/components/property-form/property-form';
import { LoadingState } from '../../shared/components/loading-state/loading-state';
import { ErrorState } from '../../shared/components/error-state/error-state';

type Status = 'loading' | 'success' | 'error';

@Component({
  selector: 'app-property-edit',
  standalone: true,
  imports: [PropertyForm, LoadingState, ErrorState],
  templateUrl: './property-edit.html',
})
export class PropertyEdit implements OnInit {
  property: Property | null = null;
  status: Status = 'loading';
  errorMsg = '';
  private id = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private propertyService: PropertyService,
    private auth: AuthService
  ) {}

  ngOnInit(): void {
    this.id = this.route.snapshot.paramMap.get('id') ?? '';
    this.load();
  }

  load(): void {
    this.status = 'loading';
    this.propertyService.getPropertyById(this.id).subscribe({
      next: (res) => {
        this.property = res.data.property;
        this.status = 'success';
      },
      error: (err) => {
        this.errorMsg = getErrorMessage(err);
        this.status = 'error';
      },
    });
  }

  // Defense in depth: even though the backend strictly blocks
  // non-author edits, we avoid even rendering the edit form for a
  // listing the current user doesn't own.
  get isOwner(): boolean {
    if (!this.property) return false;
    const owner = this.property.owner;
    const ownerId = typeof owner === 'object' ? owner._id : owner;
    return ownerId === this.auth.user()?.id;
  }

  updateFn = (payload: PropertyPayload): Observable<unknown> =>
    this.propertyService.updateProperty(this.id, payload);

  handleSaved(): void {
    this.router.navigate(['/dashboard']);
  }

  goToDashboard(): void {
    this.router.navigate(['/dashboard']);
  }
}
