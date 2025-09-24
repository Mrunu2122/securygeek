import { Component, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatPaginator, PageEvent, MatPaginatorModule } from '@angular/material/paginator';
import { MatSort, Sort, MatSortModule } from '@angular/material/sort';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { FormsModule } from '@angular/forms';

import { IssueService, Issue, IssueListResponse, IssueFilters } from '../../services/issue.service';
import { IssueFormComponent } from '../issue-form/issue-form.component';
import { IssueDetailComponent } from '../issue-detail/issue-detail.component';
import { TruncatePipe } from '../../pipes/truncate.pipe';

@Component({
  selector: 'app-issue-list',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatTableModule,
    MatPaginatorModule,
    MatSortModule,
    MatDialogModule,
    MatSnackBarModule,
    MatButtonModule,
    MatIconModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatTooltipModule,
    MatProgressSpinnerModule,
    TruncatePipe
  ],
  templateUrl: './issue-list.component.html',
  styleUrls: ['./issue-list.component.scss']
})
export class IssueListComponent implements OnInit {
  displayedColumns: string[] = ['title', 'status', 'priority', 'assignee', 'updatedAt', 'actions'];
  dataSource = new MatTableDataSource<Issue>([]);
  selectedRowIndex: string | null = null;
  
  // Pagination
  totalItems = 0;
  pageSize = 10;
  pageIndex = 0;
  pageSizeOptions = [5, 10, 25, 100];
  
  // Filters
  statusFilter = '';
  priorityFilter = '';
  assigneeFilter = '';
  searchFilter = '';
  
  // Sorting
  sortColumn = 'updated_at';
  sortDirection = 'desc';
  
  isLoading = true;
  
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;
  
  constructor(
    private issueService: IssueService,
    private dialog: MatDialog,
    private snackBar: MatSnackBar
  ) {}
  
  ngOnInit(): void {
    this.loadIssues();
  }
  
  loadIssues(): void {
    this.isLoading = true;
    
    const filters: IssueFilters = {
      status: this.statusFilter || undefined,
      priority: this.priorityFilter || undefined,
      assignee: this.assigneeFilter || undefined,
      search: this.searchFilter || undefined,
      sort_by: this.sortColumn,
      sort_order: this.sortDirection as 'asc' | 'desc',
      page: this.pageIndex + 1,
      page_size: this.pageSize
    };
    
    this.issueService.getIssues(filters).subscribe({
      next: (response) => {
        this.dataSource.data = response.items;
        this.totalItems = response.total;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error loading issues:', error);
        this.snackBar.open('Error loading issues', 'Close', { duration: 3000 });
        this.isLoading = false;
      }
    });
  }
  
  onPageChange(event: PageEvent): void {
    this.pageIndex = event.pageIndex;
    this.pageSize = event.pageSize;
    this.loadIssues();
  }
  
  onSortChange(sortState: Sort): void {
    if (sortState.active) {
      this.sortColumn = sortState.active === 'updatedAt' ? 'updated_at' : sortState.active;
      this.sortDirection = sortState.direction || 'desc';
      this.loadIssues();
    }
  }
  
  applyFilters(): void {
    this.pageIndex = 0;
    if (this.paginator) {
      this.paginator.firstPage();
    }
    this.loadIssues();
  }
  
  clearFilters(): void {
    this.statusFilter = '';
    this.priorityFilter = '';
    this.assigneeFilter = '';
    this.searchFilter = '';
    this.applyFilters();
  }
  
  openCreateDialog(): void {
    const dialogRef = this.dialog.open(IssueFormComponent, {
      width: '600px',
      data: { mode: 'create' }
    });
    
    dialogRef.afterClosed().subscribe(result => {
      if (result === 'success') {
        this.loadIssues();
      }
    });
  }
  
  openEditDialog(issue: Issue): void {
    const dialogRef = this.dialog.open(IssueFormComponent, {
      width: '600px',
      data: { mode: 'edit', issue }
    });
    
    dialogRef.afterClosed().subscribe(result => {
      if (result === 'success') {
        this.loadIssues();
      }
    });
  }
  
  openDetailDialog(issue: Issue): void {
    this.dialog.open(IssueDetailComponent, {
      width: '800px',
      data: { issue }
    });
  }
  
  getStatusDisplay(status: string): string {
    return this.issueService.getStatusDisplay(status);
  }
  
  getPriorityDisplay(priority: string): string {
    return this.issueService.getPriorityDisplay(priority);
  }
  
  formatDate(dateString: string): string {
    return new Date(dateString).toLocaleString();
  }
}
