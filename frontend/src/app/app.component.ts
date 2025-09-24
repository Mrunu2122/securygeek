import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule, 
    RouterModule, 
    MatToolbarModule, 
    MatButtonModule
  ],
  template: `
    <mat-toolbar color="primary">
      <span>Issue Tracker</span>
      <span class="spacer"></span>
      <button mat-button routerLink="/" routerLinkActive="active">Home</button>
    </mat-toolbar>

    <div class="container">
      <router-outlet></router-outlet>
    </div>
  `,
  styles: [
    'mat-toolbar { margin-bottom: 20px; }',
    '.container { padding: 20px; }',
    '.spacer { flex: 1 1 auto; }'
  ]
})
export class AppComponent {
  title = 'Issue Tracker';
}
