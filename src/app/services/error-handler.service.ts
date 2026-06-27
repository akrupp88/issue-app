import { Injectable } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { throwError } from 'rxjs';

/**
 * Service for handling HTTP errors across the application.
 * It distinguishes between client-side and server-side errors.
 */
@Injectable({ providedIn: 'root' })
export class ErrorHandlerService {
  handleError(error: HttpErrorResponse) {
    if (error.error instanceof ErrorEvent) {
      console.error('Client Error:', error.error.message);
    } else {
      console.error(`Server Error with code ${error.status}`, error.error);
    }

    return throwError(() => new Error('Es ist ein Fehler aufgetreten.'));
  }
}
