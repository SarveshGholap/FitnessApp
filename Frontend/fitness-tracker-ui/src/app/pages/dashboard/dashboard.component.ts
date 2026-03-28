import { Component, ChangeDetectorRef, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { FitnessApiService, Workout } from '../../services/fitness-api.service';
import { WorkoutComponent } from '../workout/workout.component';

@Component({
  selector: 'app-dashboard',
  templateUrl: 'dashboard.component.html',
  standalone: false
})
export class DashboardComponent {
  @ViewChild(WorkoutComponent) workoutComponent?: WorkoutComponent;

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

  constructor(
    private readonly api: FitnessApiService,
    private readonly router: Router,
    private readonly cdr: ChangeDetectorRef
  ) {
    if (!this.api.isLoggedIn()) {
      this.router.navigate(['/login']);
      return;
    }
    this.fetchWorkouts();
  }

  fetchWorkouts(): void {
    this.isLoadingWorkouts = true;

    this.api.getWorkouts().subscribe({
      next: (data) => {
        this.isLoadingWorkouts = false;
        this.workouts = [...data].sort((a, b) => b.date.localeCompare(a.date));
        this.cdr.detectChanges();
      },
      error: (error) => {
        this.isLoadingWorkouts = false;
        this.errorMessage = this.extractErrorMessage(error, 'Could not load workouts.');
        this.cdr.detectChanges();
      }
    });
  }

  addWorkout(): void {
    this.isSavingWorkout = true;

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
          this.successMessage = 'Workout added.';
          this.workoutForm = {
            name: '',
            duration: 30,
            caloriesBurned: 200,
            date: this.todayDateString()
          };
          this.cdr.detectChanges();
          this.fetchWorkouts();
        },
        error: (error) => {
          this.isSavingWorkout = false;
          this.errorMessage = this.extractErrorMessage(error, 'Could not add workout.');
          this.cdr.detectChanges();
        }
      });
  }

  logout(): void {
    this.api.clearToken();
    this.router.navigate(['/login']);
  }

  navigateToDashboard(): void {
    this.router.navigate(['/dashboard']);
  }

  openWorkoutModal(): void {
    this.workoutComponent?.openModal();
  }

  onWorkoutAdded(): void {
    this.fetchWorkouts();
  }

  private extractErrorMessage(error: unknown, fallback: string): string {
    const typedError = error as { error?: unknown };
    if (typeof typedError?.error === 'string' && typedError.error.length > 0) {
      return typedError.error;
    }
    return fallback;
  }

  private clearMessages(): void {
    this.errorMessage = '';
    this.successMessage = '';
  }

  private todayDateString(): string {
    return new Date().toISOString().slice(0, 10);
  }
}
