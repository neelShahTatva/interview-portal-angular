import { Injectable } from '@angular/core';
import { HttpParams } from '@angular/common/http';
import { APIInterfaceService } from '@shared/services';
import { Observable } from 'rxjs';
import { Category, Question } from '@modules/question-bank/models';
import { API_ROUTES } from '@shared/constant';
import { ApiResponse, PageResponse } from '@shared/models';

@Injectable({
  providedIn: 'root',
})
export class QuestionService {
  constructor(private apiInterface: APIInterfaceService) {}

  getQuestions(params?: {
    page?: number;
    size?: number;
    search?: string;
    difficulty?: string;
    categoryId?: number;
    status?: boolean;
  }): Observable<ApiResponse<PageResponse<Question>>> {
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
      if (params.difficulty) {
        httpParams = httpParams.set('difficulty', params.difficulty);
      }
      if (params.categoryId !== undefined && params.categoryId !== null) {
        httpParams = httpParams.set('categoryId', params.categoryId.toString());
      }
      if (params.status !== undefined && params.status !== null) {
        httpParams = httpParams.set('isActive', params.status.toString());
      }
    }
    return this.apiInterface.get<PageResponse<Question>>(
      API_ROUTES.QUESTIONS.GET_ALL,
      httpParams
    );
  }

  getQuestionbyId(id: number): Observable<ApiResponse<Question>> {
    return this.apiInterface.get<Question>(
      `${API_ROUTES.QUESTIONS.GET_BY_ID}${id}`
    );
  }

  createQuestion(payload: any): Observable<ApiResponse<string>> {
    return this.apiInterface.post<string>(API_ROUTES.QUESTIONS.CREATE, payload);
  }

  updateQuestion(id: number, payload: any): Observable<ApiResponse<string>> {
    return this.apiInterface.put<string>(
      `${API_ROUTES.QUESTIONS.UPDATE}${id}`,
      payload
    );
  }

  deleteQuestion(id: number): Observable<ApiResponse<string>> {
    return this.apiInterface.delete<string>(
      `${API_ROUTES.QUESTIONS.DELETE}${id}`
    );
  }

  getCategories(): Observable<ApiResponse<Category[]>> {
    return this.apiInterface.get<Category[]>(
      API_ROUTES.QUESTIONS.GET_ALL_CATEGORIES
    );
  }

  uploadQuestions(file: File): Observable<ApiResponse<Question[]>> {
    const formData = new FormData();
    formData.append('file', file);

    return new Observable((observer) => {
      this.apiInterface
        .postText<string>(API_ROUTES.QUESTIONS.UPLOAD, formData)
        .subscribe({
          next: (response) => {
            try {
              const parsed = response ? JSON.parse(response) : null;
              observer.next(
                parsed ??
                  ({
                    statusCode: 200,
                    success: true,
                    errorMessages: [],
                    result: [],
                  } as ApiResponse<Question[]>)
              );
            } catch {
              observer.next({
                statusCode: 200,
                success: true,
                errorMessages: [],
                result: [],
              } as ApiResponse<Question[]>);
            }
          },
          error: (error) => {
            const rawError = error?.error;

            try {
              const parsed =
                typeof rawError === 'string' ? JSON.parse(rawError) : rawError;
              observer.error({
                ...error,
                error: parsed ?? rawError ?? error.message ?? 'Upload failed',
              });
            } catch {
              observer.error({
                ...error,
                error: rawError ?? error.message ?? 'Upload failed',
              });
            }
          },
          complete: () => observer.complete(),
        });
    });
  }
}
