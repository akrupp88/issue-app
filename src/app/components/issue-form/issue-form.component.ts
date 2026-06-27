import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { IssueService } from '../../services/issue.service';
import { NgForm, FormsModule } from '@angular/forms';
import { MATERIAL_IMPORTS } from '../../core/material.import';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-issue-form',
  standalone: true,
  imports: [CommonModule, FormsModule, ...MATERIAL_IMPORTS],
  templateUrl: './issue-form.component.html',
})

/**
 * Issue Form Component that is responsible for creating a new issue.
 * It provides a form for users to enter issue data
 * and submits new issues to the backend service.
 */
export class IssueFormComponent {
  issue = {
    type: '',
    eventDate: '',
    description: '',
  };
  userId = 'USR-004'; // ToDo: User authentication

  constructor(
    private service: IssueService,
    private router: Router,
    private snackBar: MatSnackBar
  ) {}

  showAlert() {
    this.snackBar.open(
      'Es existiert bereits ein offenes Anliegen dieser Art!',
      'Schließen',
      {
        duration: 5000,
        horizontalPosition: 'right',
        verticalPosition: 'top',
      },
    );
  }

  submit(form: NgForm) {
    if (form.invalid) return;

    this.service
      .checkIssue(this.issue.type, this.userId)
      .subscribe((existingIssue) => {
        if (existingIssue.length > 0) {
          this.showAlert();
          return;
        }

        const newIssue = { ...this.issue, userId: this.userId };
        this.service
          .createIssue(newIssue)
          .subscribe(() => this.router.navigate(['/dashboard']));
      });
  }
}
