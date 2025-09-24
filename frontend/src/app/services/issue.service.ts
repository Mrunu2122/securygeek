import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { environment } from '../../environments/environment';

export interface Issue {
  id: string;
  title: string;
  description?: string;
  status: 'open' | 'in_progress' | 'resolved' | 'closed';
  priority: 'low' | 'medium' | 'high' | 'critical';
  assignee?: string;
  created_at: string;
  updated_at: string;
}

export interface IssueListResponse {
  items: Issue[];
  total: number;
  page: number;
  page_size: number;
  total_pages: number;
}

export interface IssueFilters {
  status?: string;
  priority?: string;
  assignee?: string;
  search?: string;
  sort_by?: string;
  sort_order?: 'asc' | 'desc';
  page?: number;
  page_size?: number;
}

@Injectable({
  providedIn: 'root'
})
export class IssueService {
  private apiUrl = environment.apiUrl;
  private http = inject(HttpClient);

  getIssues(filters: IssueFilters = {}): Observable<IssueListResponse> {
    let params = new HttpParams();
    
    // Add filters to params if they exist
    Object.entries(filters).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        params = params.set(key, value.toString());
      }
    });

    console.log('Fetching issues from:', `${this.apiUrl}/issues`);
    console.log('With params:', params.toString());
    
    return this.http.get<IssueListResponse>(`${this.apiUrl}/issues`, { params }).pipe(
      catchError(this.handleError<IssueListResponse>('getIssues'))
    );
  }

  getIssue(id: string): Observable<Issue> {
    return this.http.get<Issue>(`${this.apiUrl}/issues/${id}`).pipe(
      catchError(this.handleError<Issue>('getIssue'))
    );
  }

  createIssue(issue: Omit<Issue, 'id' | 'created_at' | 'updated_at'>): Observable<Issue> {
    console.log('Sending request to:', `${this.apiUrl}/issues`);
    console.log('Request payload:', issue);
    return this.http.post<Issue>(`${this.apiUrl}/issues`, issue, {
      headers: { 'Content-Type': 'application/json' }
    }).pipe(
      catchError(error => {
        console.error('Error creating issue:', error);
        console.error('Error details:', {
          status: error.status,
          statusText: error.statusText,
          url: error.url,
          error: error.error
        });
        return throwError(() => error);
      })
    );
  }

  updateIssue(id: string, issue: Partial<Issue>): Observable<Issue> {
    return this.http.put<Issue>(`${this.apiUrl}/issues/${id}`, issue).pipe(
      catchError(this.handleError<Issue>('updateIssue'))
    );
  }

  private handleError<T>(operation = 'operation') {
    return (error: HttpErrorResponse): Observable<T> => {
      console.error(`${operation} failed:`, error);
      let errorMessage = 'An error occurred';
      if (error.error instanceof ErrorEvent) {
        // Client-side error
        errorMessage = `Error: ${error.error.message}`;
      } else {
        // Server-side error
        errorMessage = `Error Code: ${error.status}\nMessage: ${error.message}`;
      }
      console.error(errorMessage);
      return throwError(() => new Error(errorMessage));
    };
  }

  // Helper method to get status display names
  getStatusDisplay(status: string): string {
    const statusMap: {[key: string]: string} = {
      'open': 'Open',
      'in_progress': 'In Progress',
      'resolved': 'Resolved',
      'closed': 'Closed'
    };
    return statusMap[status] || status;
  }

  // Helper method to get priority display names
  getPriorityDisplay(priority: string): string {
    const priorityMap: {[key: string]: string} = {
      'low': 'Low',
      'medium': 'Medium',
      'high': 'High',
      'critical': 'Critical'
    };
    return priorityMap[priority] || priority;
  }
}
