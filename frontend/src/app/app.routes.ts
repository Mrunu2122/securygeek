import { Routes } from '@angular/router';
import { IssueListComponent } from './components/issue-list/issue-list.component';

export const routes: Routes = [
  { path: '', redirectTo: '/issues', pathMatch: 'full' },
  { path: 'issues', component: IssueListComponent },
  { path: '**', redirectTo: '/issues' }
];
