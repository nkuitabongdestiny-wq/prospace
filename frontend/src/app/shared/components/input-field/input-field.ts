import { Component, EventEmitter, Input, Output } from '@angular/core';

// Reusable form input — keeps every form in the app visually
// consistent and avoids re-typing label/error markup everywhere.
// Uses plain @Input/@Output (value + valueChange) rather than a full
// ControlValueAccessor, since our forms use simple component state
// objects rather than Angular's ReactiveForms — this keeps the
// component lightweight while still supporting [(value)] banana-in-a-box
// two-way binding. Template control flow uses the built-in @if/@else
// syntax, so no CommonModule import is needed here.
@Component({
  selector: 'app-input-field',
  standalone: true,
  imports: [],
  templateUrl: './input-field.html',
})
export class InputField {
  @Input() label = '';
  @Input() name = '';
  @Input() type: 'text' | 'email' | 'password' | 'number' = 'text';
  @Input() value = '';
  @Input() placeholder = '';
  @Input() error = '';
  @Input() required = false;
  @Input() inputAs: 'input' | 'textarea' = 'input';
  @Input() rows = 4;

  @Output() valueChange = new EventEmitter<string>();

  onInput(event: Event): void {
    const target = event.target as HTMLInputElement | HTMLTextAreaElement;
    this.valueChange.emit(target.value);
  }
}
