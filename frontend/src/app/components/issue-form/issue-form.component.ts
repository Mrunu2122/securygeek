import { Component, Inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

import { Issue, IssueService } from '../../services/issue.service';

export interface IssueFormData {
  mode: 'create' | 'edit';
  issue?: Issue;
}

@Component({
  selector: 'app-issue-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatSnackBarModule,
    MatButtonModule,
    MatIconModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatProgressSpinnerModule
  ],
  templateUrl: './issue-form.component.html',
  styleUrls: ['./issue-form.component.scss']
})
export class IssueFormComponent implements OnInit {
  issueForm: FormGroup;
  isSubmitting = false;
  
  // Form options
  statusOptions = [
    { value: 'open', viewValue: 'Open' },
    { value: 'in_progress', viewValue: 'In Progress' },
    { value: 'resolved', viewValue: 'Resolved' },
    { value: 'closed', viewValue: 'Closed' }
  ];
  
  priorityOptions = [
    { value: 'low', viewValue: 'Low' },
    { value: 'medium', viewValue: 'Medium' },
    { value: 'high', viewValue: 'High' },
    { value: 'critical', viewValue: 'Critical' }
  ];
  
  constructor(
    private fb: FormBuilder,
    private issueService: IssueService,
    private dialogRef: MatDialogRef<IssueFormComponent>,
    private snackBar: MatSnackBar,
    @Inject(MAT_DIALOG_DATA) public data: IssueFormData
  ) {
    this.issueForm = this.fb.group({
      title: ['', [Validators.required, Validators.maxLength(200)]],
      description: [''],
      status: ['open', Validators.required],
      priority: ['medium', Validators.required],
      assignee: [''],
    });
  }
  
  ngOnInit(): void {
    if (this.data.mode === 'edit' && this.data.issue) {
      this.issueForm.patchValue({
        title: this.data.issue.title,
        description: this.data.issue.description || '',
        status: this.data.issue.status,
        priority: this.data.issue.priority,
        assignee: this.data.issue.assignee || ''
      });
    }
  }
  
  get formTitle(): string {
    return this.data.mode === 'create' ? 'Create New Issue' : 'Edit Issue';
  }
  
  get submitButtonText(): string {
    return this.data.mode === 'create' ? 'Create' : 'Update';
  }
  
  onSubmit(): void {
    if (this.issueForm.invalid) {
      return;
    }
    
    this.isSubmitting = true;
    const formData = this.issueForm.value;
    
    if (this.data.mode === 'create') {
      this.createIssue(formData);
    } else {
      this.updateIssue(formData);
    }
  }
  
  private createIssue(issueData: any): void {
    this.issueService.createIssue(issueData).subscribe({
      next: () => {
        this.snackBar.open('Issue created successfully', 'Close', { duration: 3000 });
        this.dialogRef.close('success');
      },
      error: (error) => {
        console.error('Error creating issue:', error);
        this.snackBar.open('Error creating issue', 'Close', { duration: 3000 });
        this.isSubmitting = false;
      }
    });
  }
  
  private updateIssue(issueData: any): void {
    if (!this.data.issue) return;
    
    this.issueService.updateIssue(this.data.issue.id, issueData).subscribe({
      next: () => {
        this.snackBar.open('Issue updated successfully', 'Close', { duration: 3000 });
        this.dialogRef.close('success');
      },
      error: (error) => {
        console.error('Error updating issue:', error);
        this.snackBar.open('Error updating issue', 'Close', { duration: 3000 });
        this.isSubmitting = false;
      }
    });
  }
  
  onCancel(): void {
    this.dialogRef.close();
  }
}
