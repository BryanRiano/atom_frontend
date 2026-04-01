import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog } from '@angular/material/dialog';
import { AuthFacade } from '../../core/application/auth.facade';
import { AppAutoFocusDirective } from '../../shared/directives/app-auto-focus.directive';
import { ConfirmRegisterDialogComponent } from './confirm-register-dialog.component';
import { EMPTY, finalize, switchMap } from 'rxjs';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    AppAutoFocusDirective,
  ],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss',
})
export class LoginComponent {
  private readonly fb = inject(FormBuilder);
  private readonly auth = inject(AuthFacade);
  private readonly router = inject(Router);
  private readonly dialog = inject(MatDialog);

  readonly form = this.fb.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
  });

  busy = false;
  error: string | null = null;

  submit(): void {
    if (this.busy) return;
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.error = null;
    this.busy = true;
    const email = this.form.controls.email.value.trim();
    this.auth
      .lookup(email)
      .pipe(
        switchMap((user) => {
          if (user) {
            return this.auth.loginAndStore(email);
          }
          return this.dialog
            .open(ConfirmRegisterDialogComponent, {
              width: 'min(100%, 420px)',
              data: { email },
              ariaDescribedBy: 'confirm-desc',
            })
            .afterClosed()
            .pipe(
              switchMap((ok) => {
                if (!ok) return EMPTY;
                return this.auth.registerAndStore(email);
              })
            );
        }),
        finalize(() => {
          this.busy = false;
        })
      )
      .subscribe({
        next: () => this.router.navigateByUrl('/tasks'),
        error: () => {
          this.error = 'Something went wrong. Try again.';
        },
      });
  }
}
