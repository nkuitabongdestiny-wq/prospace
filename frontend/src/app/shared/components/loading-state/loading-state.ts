import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-loading-state',
  standalone: true,
  imports: [],
  templateUrl: './loading-state.html',
})
export class LoadingState {
  @Input() message = 'Loading...';
}
