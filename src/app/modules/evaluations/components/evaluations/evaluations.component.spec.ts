import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { of } from 'rxjs';
import { ToastrService } from 'ngx-toastr';

import { EvaluationsComponent } from './evaluations.component';
import { EvaluationService } from '@modules/evaluations/services';

describe('EvaluationsComponent', () => {
  let component: EvaluationsComponent;
  let fixture: ComponentFixture<EvaluationsComponent>;
  let evaluationServiceSpy: jasmine.SpyObj<EvaluationService>;
  let toastrSpy: jasmine.SpyObj<ToastrService>;

  beforeEach(async () => {
    evaluationServiceSpy = jasmine.createSpyObj('EvaluationService', [
      'getCandidates',
      'getCandidateEvaluation',
      'evaluateAssessment',
      'updateEvaluationComment',
    ]);
    evaluationServiceSpy.getCandidates.and.returnValue(of({ result: [] }));

    toastrSpy = jasmine.createSpyObj('ToastrService', [
      'success',
      'error',
      'warning',
    ]);

    await TestBed.configureTestingModule({
      imports: [EvaluationsComponent, NoopAnimationsModule],
      providers: [
        { provide: EvaluationService, useValue: evaluationServiceSpy },
        { provide: ToastrService, useValue: toastrSpy },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(EvaluationsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should load existing evaluation comment when candidate is already evaluated', () => {
    evaluationServiceSpy.getCandidateEvaluation.and.returnValue(
      of({
        assessmentId: 5,
        assessmentTitle: 'Java Core Test',
        isEvaluated: true,
        evaluation: {
          isSuccess: true,
          submissionId: 12,
          comment: 'Well structured code',
          overallScore: 8,
          totalQuestions: 1,
          evaluations: [],
        },
      })
    );

    component.onCandidateChange(1);

    expect(component.savedComment).toBe('Well structured code');
    expect(component.commentText).toBe('Well structured code');
    expect(component.isEditingComment).toBeFalse();
  });

  it('should save and update optional comment after evaluation', () => {
    component.submissionState.set({
      isLoading: false,
      isSuccess: true,
      isError: false,
      errorMessage: null,
      result: {
        isSuccess: true,
        submissionId: 12,
        comment: null,
        overallScore: 9,
        totalQuestions: 1,
        evaluations: [],
      },
    });
    component.commentText = '  Great handling of edge cases.  ';

    evaluationServiceSpy.updateEvaluationComment.and.returnValue(
      of({
        statusCode: 200,
        success: true,
        result: {
          id: 12,
          comment: 'Great handling of edge cases.',
        },
      })
    );

    component.saveComment();

    expect(evaluationServiceSpy.updateEvaluationComment).toHaveBeenCalledWith(
      12,
      'Great handling of edge cases.'
    );
    expect(component.savedComment).toBe('Great handling of edge cases.');
    expect(component.commentText).toBe('Great handling of edge cases.');
    expect(component.isEditingComment).toBeFalse();
    expect(component.submissionState().result?.comment).toBe(
      'Great handling of edge cases.'
    );
    expect(toastrSpy.success).toHaveBeenCalledWith(
      'Comment saved successfully'
    );
  });
});
