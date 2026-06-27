import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { IssueService } from '../../services/issue.service';
import { Issue } from '../../models/issue.model';
import { MATERIAL_IMPORTS } from '../../core/material.import';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule, ...MATERIAL_IMPORTS],
  templateUrl: './dashboard.component.html',
})

/**
 * Dashboard component that displays all issues for the current user.
 * It loads the issues from the backend and allows navigation
 * to the issue detail view or the new issue form.
 */
export class DashboardComponent implements OnInit {
  issueList: Issue[] = [];
  userId = 'USR-004'; // ToDo: User authentication

  constructor(
    private service: IssueService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadIssues();
  }

  loadIssues() {
    this.service
      .getAllIssues(this.userId)
      .subscribe((data) => (this.issueList = data));
  }

  goToDetail(id: string) {
    this.router.navigate(['/detail', id]);
  }
  newIssue() {
    this.router.navigate(['/new']);
  }
}
