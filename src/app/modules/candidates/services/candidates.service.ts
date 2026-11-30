import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiResponse, PageResponse } from '@shared/models';

@Injectable({
  providedIn: 'root',
})
export class CandidatesService {

  private readonly apiUrl = 'http://localhost:8080/candidates';

  constructor(
    private readonly http: HttpClient
  ) { }

  getCandidates(params?: {
    page?: number;
    size?: number;
    search?: string;
  }): Observable<ApiResponse<PageResponse<any>>> {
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
    return this.http.get<ApiResponse<PageResponse<any>>>(this.apiUrl, {
      params: httpParams,
    });
  }

  getAllCandidates(): Observable<ApiResponse<any[]>> {
    return this.http.get<ApiResponse<any[]>>(`${this.apiUrl}/all`);
  }

  createCandidate(payload: any): Observable<any> {
    return this.http.post(this.apiUrl, payload);
  }

  updateCandidate(id: number, payload: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}`, payload);
  }

  deleteCandidate(id: number, comment: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`,
       {
      body: {
        comment: comment
      }
    });
  }
}
