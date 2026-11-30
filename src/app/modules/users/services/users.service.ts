import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiResponse, PageResponse } from '@shared/models';

@Injectable({
  providedIn: 'root',
})
export class UsersService {
  private readonly apiUrl = 'http://localhost:8080/users';

  constructor(private readonly http: HttpClient) {}

  getUsers(params?: {
    page?: number;
    size?: number;
    search?: string;
    roleId?: number;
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
      if (params.roleId !== undefined && params.roleId !== null) {
        httpParams = httpParams.set('roleId', params.roleId.toString());
      }
    }
    return this.http.get<ApiResponse<PageResponse<any>>>(this.apiUrl, {
      params: httpParams,
    });
  }

  createUser(payload: any) {
    return this.http.post(this.apiUrl, payload);
  }

  updateUser(id: number, payload: any) {
    return this.http.put(`${this.apiUrl}/${id}`, payload);
  }

  deleteUser(id: number) {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }

  getProfile() {
    return this.http.get<any>(`${this.apiUrl}/profile`);
  }

  uploadProfilePicture(file: File) {
    const formData = new FormData();
    formData.append('file', file);
    return this.http.post<any>(`${this.apiUrl}/profile/picture`, formData);
  }

  updateProfile(payload: any) {
    return this.http.put<any>(`${this.apiUrl}/profile`, payload);
  }
}
