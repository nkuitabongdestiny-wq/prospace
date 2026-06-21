import { Component, OnInit } from '@angular/core';
import { PropertyService } from '../../core/services/property.service';
import { getErrorMessage } from '../../core/services/get-error-message';
import { Property, PropertyFilters } from '../../core/models/property.model';
import { FilterSidebar } from '../../shared/components/filter-sidebar/filter-sidebar';
import { PropertyCard } from '../../shared/components/property-card/property-card';
import { LoadingState } from '../../shared/components/loading-state/loading-state';
import { EmptyState } from '../../shared/components/empty-state/empty-state';
import { ErrorState } from '../../shared/components/error-state/error-state';

type Status = 'loading' | 'success' | 'error';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [FilterSidebar, PropertyCard, LoadingState, EmptyState, ErrorState],
  templateUrl: './home.html',
})
export class Home implements OnInit {
  properties: Property[] = [];
  filters: PropertyFilters = {};
  status: Status = 'loading';
  errorMsg = '';

  constructor(private propertyService: PropertyService) {}

  // Mount-once initial load — Angular's ngOnInit is the lifecycle
  // equivalent of React's useEffect(() => {...}, []) with an empty
  // dependency array.
  ngOnInit(): void {
    this.loadProperties(this.filters);
  }

  loadProperties(activeFilters: PropertyFilters): void {
    this.status = 'loading';
    this.propertyService.getProperties(activeFilters).subscribe({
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

  handleApplyFilters(next: PropertyFilters): void {
    this.filters = next;
    this.loadProperties(next);
  }

  retry(): void {
    this.loadProperties(this.filters);
  }
}
