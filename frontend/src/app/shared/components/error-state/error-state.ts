import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-error-state',
  standalone: true,
  imports: [],
  templateUrl: './error-state.html',
})
export class ErrorState {
  @Input() message = 'Something went wrong. Please try again.';
  @Input() showRetry = true;
  @Input() retryLabel = 'Try again';

  @Output() retry = new EventEmitter<void>();
}
