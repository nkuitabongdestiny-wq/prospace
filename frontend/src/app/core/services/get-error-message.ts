import { HttpErrorResponse } from '@angular/common/http';

// Centralizes "what string do I show the user" logic, mirroring the
// getErrorMessage helper from the React version.
export function getErrorMessage(err: unknown): string {
  if (err instanceof HttpErrorResponse) {
    if (err.error?.message) return err.error.message;
    if (err.status === 0) {
      return 'Could not reach the server. Check your connection and try again.';
    }
    return err.message || 'An unexpected error occurred.';
  }
  if (err instanceof Error) return err.message;
  return 'An unexpected error occurred.';
}
