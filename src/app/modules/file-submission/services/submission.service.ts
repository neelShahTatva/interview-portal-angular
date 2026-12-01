import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ApiResponse, PageResponse } from '@shared/models';
import { Submission } from '@modules/file-submission/models';

@Injectable({
  providedIn: 'root',
})
export class SubmissionService {
  private apiUrl = 'http://localhost:8080/submissions';

  constructor(private readonly http: HttpClient) {}

  getSubmissions(params?: {
    page?: number;
    size?: number;
    search?: string;
  }): Observable<ApiResponse<PageResponse<Submission>>> {
    let httpParams = new HttpParams();
    if (params) {
      if (params.page !== undefined && params.page !== null) {
        httpParams = httpParams.set('page', params.page.toString());
      }
      if (params.size !== undefined && params.size !== null) {
        httpParams = httpParams.set('size', params.size.toString());
      }
      if (params.search) {
        httpParams = httpParams.set('search', params.search.trim());
      }
    }
    return this.http.get<ApiResponse<PageResponse<Submission>>>(this.apiUrl, {
      params: httpParams,
    });
  }

  getSubmissionById(id: number): Observable<ApiResponse<Submission>> {
    return this.http.get<ApiResponse<Submission>>(`${this.apiUrl}/${id}`);
  }

  deleteSubmission(id: number): Observable<ApiResponse<void>> {
    return this.http.delete<ApiResponse<void>>(`${this.apiUrl}/${id}`);
  }
}
