import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { PropertyService } from '../../core/services/property.service';
import { getErrorMessage } from '../../core/services/get-error-message';
import { Property } from '../../core/models/property.model';
import { PropertyCard } from '../../shared/components/property-card/property-card';
import { LoadingState } from '../../shared/components/loading-state/loading-state';
import { EmptyState } from '../../shared/components/empty-state/empty-state';
import { ErrorState } from '../../shared/components/error-state/error-state';
import { Button } from '../../shared/components/button/button';

type Status = 'loading' | 'success' | 'error';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [PropertyCard, LoadingState, EmptyState, ErrorState, Button],
  templateUrl: './dashboard.html',
})
export class Dashboard implements OnInit {
  properties: Property[] = [];
  status: Status = 'loading';
  errorMsg = '';
  deletingId: string | null = null;
  confirmTarget: Property | null = null;

  constructor(private propertyService: PropertyService, private router: Router) {}

  ngOnInit(): void {
    this.loadMine();
  }

  loadMine(): void {
    this.status = 'loading';
    this.propertyService.getMyProperties().subscribe({
      next: (res) => {
        this.properties = res.data.properties;
        this.status = 'success';
      },
      error: (err) => {
        this.errorMsg = getErrorMessage(err);
        this.status = 'error';
      },
    });
  }

  goToCreate(): void {
    this.router.navigate(['/properties/new']);
  }

  handleEdit(property: Property): void {
    this.router.navigate(['/properties', property._id, 'edit']);
  }

  handleDeleteRequest(property: Property): void {
    this.confirmTarget = property;
  }

  cancelDelete(): void {
    this.confirmTarget = null;
  }

  confirmDelete(): void {
    if (!this.confirmTarget) return;
    const target = this.confirmTarget;
    this.deletingId = target._id;

    this.propertyService.deleteProperty(target._id).subscribe({
      next: () => {
        this.properties = this.properties.filter((p) => p._id !== target._id);
        this.deletingId = null;
        this.confirmTarget = null;
      },
      error: (err) => {
        this.errorMsg = getErrorMessage(err);
        this.deletingId = null;
        this.confirmTarget = null;
      },
    });
  }
}
