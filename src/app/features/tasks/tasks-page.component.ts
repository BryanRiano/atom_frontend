import { AsyncPipe, DatePipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatIconModule } from '@angular/material/icon';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { BehaviorSubject, Observable, switchMap } from 'rxjs';
import { TaskFacade } from '../../core/application/task.facade';
import { AuthFacade } from '../../core/application/auth.facade';
import type { Task } from '../../core/domain/task.model';
import { EditTaskDialogComponent } from './edit-task-dialog.component';

@Component({
  selector: 'app-tasks-page',
  standalone: true,
  imports: [
    AsyncPipe,
    DatePipe,
    ReactiveFormsModule,
    MatToolbarModule,
    MatButtonModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatCheckboxModule,
    MatIconModule,
  ],
  templateUrl: './tasks-page.component.html',
  styleUrl: './tasks-page.component.scss',
})
export class TasksPageComponent {
  private readonly tasksApi = inject(TaskFacade);
  private readonly auth = inject(AuthFacade);
  private readonly router = inject(Router);
  private readonly fb = inject(FormBuilder);
  private readonly dialog = inject(MatDialog);

  private readonly refresh$ = new BehaviorSubject<void>(undefined);

  readonly tasks$: Observable<Task[]> = this.refresh$.pipe(
    switchMap(() => this.tasksApi.list())
  );

  readonly form = this.fb.nonNullable.group({
    title: ['', [Validators.required, Validators.maxLength(500)]],
    description: ['', [Validators.maxLength(5000)]],
  });

  trackById(_: number, t: Task): string {
    return t.id;
  }

  logout(): void {
    this.auth.logout();
    void this.router.navigateByUrl('/login');
  }

  create(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const { title, description } = this.form.getRawValue();
    this.tasksApi.create(title.trim(), description?.trim() ?? '').subscribe({
      next: () => {
        this.form.reset();
        this.refresh$.next();
      },
    });
  }

  toggle(task: Task, completed: boolean): void {
    this.tasksApi.update(task.id, { completed }).subscribe({
      next: () => this.refresh$.next(),
    });
  }

  edit(task: Task): void {
    this.dialog
      .open(EditTaskDialogComponent, {
        data: { task },
        width: 'min(100%, 480px)',
      })
      .afterClosed()
      .subscribe((result) => {
        if (!result) return;
        this.tasksApi.update(task.id, result).subscribe({
          next: () => this.refresh$.next(),
        });
      });
  }

  remove(task: Task): void {
    if (!confirm('Delete this task?')) return;
    this.tasksApi.delete(task.id).subscribe({
      next: () => this.refresh$.next(),
    });
  }
}
