import { Injectable } from '@angular/core';
import { Issue } from '../models/issue.model';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { ErrorHandlerService } from './error-handler.service';

// Mockup data
const issues: Issue[] = [
  {
    id: 'ISS-1001',
    userId: 'USR-001',
    type: 'Technisches Problem',
    eventDate: '2026-03-01T11:40:00Z',
    description: 'Login funktioniert nicht nach Passwortänderung.',
    status: 'wird bearbeitet',
    createdDate: '2026-03-02T11:30:00Z',
    modifiedDate: '2026-03-05T09:30:00Z',
    historyEntries: [
      {
        date: '2026-03-02T11:30:00Z',
        status: 'offen',
        comment: 'Anliegen wurde erstellt',
      },
      {
        date: '2026-03-05T09:30:00Z',
        status: 'wird bearbeitet',
        comment: 'Support-Team untersucht das Problem',
      },
    ],
  },
  {
    id: 'ISS-1002',
    userId: 'USR-002',
    type: 'Abrechnung',
    eventDate: '2026-02-20T07:06:00Z',
    description: 'Rechnung enthält falschen Betrag.',
    status: 'abgeschlossen',
    createdDate: '2026-02-21T11:08:00Z',
    modifiedDate: '2026-02-22T10:30:00Z',
    completedDate: '2026-02-22T10:30:00Z',
    historyEntries: [
      {
        date: '2026-02-21T11:08:00Z',
        status: 'offen',
        comment: 'Kunde meldet falsche Rechnung',
      },
      {
        date: '2026-02-21T12:05:00Z',
        status: 'wird bearbeitet',
        comment: 'Rechnung wird überprüft',
      },
      {
        date: '2026-02-22T10:30:00Z',
        status: 'abgeschlossen',
        comment: 'Korrigierte Rechnung versendet',
      },
    ],
  },
  {
    id: 'ISS-1003',
    userId: 'USR-003',
    type: 'Zugang',
    eventDate: '2026-03-10T17:30:00Z',
    description: 'Benutzer benötigt Zugriff auf neues Modul.',
    status: 'offen',
    createdDate: '2026-03-11T10:30:00Z',
    historyEntries: [
      {
        date: '2026-03-11T10:30:00Z',
        status: 'offen',
        comment: 'Anfrage eingegangen',
      },
    ],
  },
  {
    id: 'ISS-1004',
    userId: 'USR-004',
    type: 'Sonstiges',
    eventDate: '2026-01-15T15:04:00Z',
    description: 'Frage zu neuen Systemfunktionen.',
    status: 'abgelehnt',
    createdDate: '2026-01-16T12:31:00Z',
    modifiedDate: '2026-01-16T13:35:00Z',
    completedDate: '2026-01-16T13:35:00Z',
    historyEntries: [
      {
        date: '2026-01-16T12:32:00Z',
        status: 'offen',
        comment: 'Anliegen wurde eingereicht',
      },
      {
        date: '2026-01-16T13:35:00Z',
        status: 'abgelehnt',
        comment: 'Kein Supportfall, Nutzer wurde an Dokumentation verwiesen',
      },
    ],
  },
];

/**
 * Issue Service for handling API calls related to issues.
 * Provides methods to fetch, create and check issues.
 */
@Injectable({ providedIn: 'root' })
export class IssueService {
  private baseUrl = 'http://localhost:3000/api/issue'; 

  constructor(
    private http: HttpClient,
    private errorHandler: ErrorHandlerService,
  ) {}

  getAllIssues(userId: string): Observable<Issue[]> {
    return of(issues);
    /*return this.http
      .get<Issue[]>(`${this.baseUrl}?userId=${userId}`)
      .pipe(catchError(this.errorHandler.handleError));
      */
  }

  getIssueById(id: string): Observable<Issue> {
    return of(issues[0]);
    /*return this.http
      .get<Issue>(`${this.baseUrl}/${id}`)
      .pipe(catchError(this.errorHandler.handleError));
      */
  }

  createIssue(issue: Partial<Issue>): Observable<Issue> {
    return of(issues[1]);
    /* return this.http
       .post<Issue>(this.baseUrl, issue)
       .pipe(catchError(this.errorHandler.handleError));
       */
  }

  checkIssue(type: string, userId: string): Observable<Issue[]> {
    return of([issues[2]]);
    /* return this.http
       .get<Issue[]>(`${this.baseUrl}?art=${type}&status=offen?userId=${userId}`)
       .pipe(catchError(this.errorHandler.handleError));
       */
  }
}
