import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { PropertyService } from '../../core/services/property.service';
import { getErrorMessage } from '../../core/services/get-error-message';
import { Property } from '../../core/models/property.model';
import { LoadingState } from '../../shared/components/loading-state/loading-state';
import { ErrorState } from '../../shared/components/error-state/error-state';

type Status = 'loading' | 'success' | 'error';

@Component({
  selector: 'app-property-detail',
  standalone: true,
  imports: [RouterLink, LoadingState, ErrorState],
  templateUrl: './property-detail.html',
})
export class PropertyDetail implements OnInit {
  property: Property | null = null;
  status: Status = 'loading';
  errorMsg = '';
  private id = '';

  constructor(private route: ActivatedRoute, private propertyService: PropertyService) {}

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

  get formattedPrice(): string {
    if (!this.property) return '';
    return new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 }).format(this.property.price);
  }

  get ownerUsername(): string | null {
    if (!this.property) return null;
    const owner = this.property.owner;
    return typeof owner === 'object' ? owner.username : null;
  }

  get coverImage(): string | undefined {
    return this.property?.imageUrls?.[0];
  }
}
