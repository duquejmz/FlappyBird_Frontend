import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule],
  template: `
    <header class="app-header">
      <div class="header-content">
        <h1 class="app-title">{{ title }}</h1>
        <div class="header-actions" *ngIf="showActions">
          <ng-content></ng-content>
        </div>
      </div>
    </header>
  `,
  styles: [`
    .app-header {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      padding: 1rem 0;
      box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
    }
    
    .header-content {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 1rem;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    
    .app-title {
      margin: 0;
      font-size: 1.5rem;
      font-weight: bold;
    }
    
    .header-actions {
      display: flex;
      gap: 1rem;
      align-items: center;
    }
  `]
})
export class HeaderComponent {
  @Input() title: string = 'Flappy Bird';
  @Input() showActions: boolean = true;
}
