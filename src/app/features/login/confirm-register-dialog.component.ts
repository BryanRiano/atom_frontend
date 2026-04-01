import { Component, inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';

export interface ConfirmRegisterData {
  email: string;
}

@Component({
  selector: 'app-confirm-register-dialog',
  standalone: true,
  imports: [MatDialogModule, MatButtonModule],
  template: `
    <h2 mat-dialog-title>Create account</h2>
    <mat-dialog-content>
      <p id="confirm-desc">No account exists for <strong>{{ data.email }}</strong>. Create one and continue?</p>
    </mat-dialog-content>
    <mat-dialog-actions align="end">
      <button mat-button type="button" mat-dialog-close="false">Cancel</button>
      <button mat-flat-button color="primary" type="button" [mat-dialog-close]="true">
        Create and continue
      </button>
    </mat-dialog-actions>
  `,
})
export class ConfirmRegisterDialogComponent {
  readonly data = inject<ConfirmRegisterData>(MAT_DIALOG_DATA);
}
