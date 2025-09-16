import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule],
  template: `
    <footer class="app-footer">
      <div class="footer-content">
        <p class="copyright">{{ copyrightText }}</p>
        <div class="footer-links" *ngIf="showLinks">
          <ng-content></ng-content>
        </div>
      </div>
    </footer>
  `,
  styles: [`
    .app-footer {
      background: #333;
      color: white;
      padding: 1rem 0;
      margin-top: auto;
    }
    
    .footer-content {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 1rem;
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 1rem;
    }
    
    .copyright {
      margin: 0;
      font-size: 0.9rem;
      color: rgba(255, 255, 255, 0.8);
    }
    
    .footer-links {
      display: flex;
      gap: 1rem;
      align-items: center;
    }
  `]
})
export class FooterComponent {
  @Input() copyrightText: string = '© 2024 Flappy Bird Game';
  @Input() showLinks: boolean = true;
}
