import { Component, ChangeDetectorRef, Output, EventEmitter, ViewChild, TemplateRef } from '@angular/core';
import { Router } from '@angular/router';
import { FitnessApiService, Workout } from '../../services/fitness-api.service';
import { NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-workout',
  templateUrl: 'workout.component.html',
  standalone: false
})
export class WorkoutComponent {
  @ViewChild('workoutModal') workoutModal?: TemplateRef<any>;
  @Output() workoutAdded = new EventEmitter<void>();

  workouts: Workout[] = [];
  workoutForm = {
    name: '',
    duration: 30,
    caloriesBurned: 200,
    date: this.todayDateString()
  };

  isLoadingWorkouts = false;
  isSavingWorkout = false;
  errorMessage = '';
  successMessage = '';
  modalRef?: NgbModalRef;

  constructor(
    private readonly api: FitnessApiService,
    private readonly router: Router,
    private readonly cdr: ChangeDetectorRef,
    private readonly modalService: NgbModal
  ){}

  openModal(): void {
    this.resetForm();
    this.modalRef = this.modalService.open(this.workoutModal, { size: 'lg' });
  }

  closeModal(): void {
    this.modalRef?.dismiss();
  }
   
  addWorkout(): void {
    if (!this.workoutForm.name.trim()) {
      this.errorMessage = 'Workout name is required.';
      this.cdr.detectChanges();
      return;
    }

    this.isSavingWorkout = true;
    this.errorMessage = '';

    this.api
      .addWorkout({
        name: this.workoutForm.name.trim(),
        duration: Number(this.workoutForm.duration),
        caloriesBurned: Number(this.workoutForm.caloriesBurned),
        date: new Date(this.workoutForm.date).toISOString()
      })
      .subscribe({
        next: () => {
          this.isSavingWorkout = false;
          this.successMessage = 'Workout added successfully.';
          this.cdr.detectChanges();
          setTimeout(() => {
            this.closeModal();
            this.workoutAdded.emit();
          }, 1000);
        },
        error: (error) => {
          this.isSavingWorkout = false;
          this.errorMessage = this.extractErrorMessage(error, 'Could not add workout.');
          this.cdr.detectChanges();
        }
      });
  }

  private resetForm(): void {
    this.workoutForm = {
      name: '',
      duration: 30,
      caloriesBurned: 200,
      date: this.todayDateString()
    };
    this.errorMessage = '';
    this.successMessage = '';
  }

  private extractErrorMessage(error: unknown, fallback: string): string {
    const typedError = error as { error?: unknown };
    if (typeof typedError?.error === 'string' && typedError.error.length > 0) {
      return typedError.error;
    }
    return fallback;
  }

  private todayDateString(): string {
    return new Date().toISOString().slice(0, 10);
  }
}
