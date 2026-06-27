import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { IssueService } from '../../services/issue.service';
import { Issue } from '../../models/issue.model';
import { MATERIAL_IMPORTS } from '../../core/material.import';

@Component({
  selector: 'app-issue-detail',
  standalone: true,
  imports: [CommonModule, ...MATERIAL_IMPORTS],
  templateUrl: './issue-detail.component.html',
})

/**
 * Issue Detail Component that displays the details of a specific issue.
 * It retrieves the issue ID from the route and loads the
 * corresponding issue from the backend service.
 */
export class IssueDetailComponent implements OnInit {
  issue?: Issue;

  constructor(
    private route: ActivatedRoute,
    private service: IssueService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id')!;
    this.service.getIssueById(id).subscribe((issue) => (this.issue = issue));
  }
}
