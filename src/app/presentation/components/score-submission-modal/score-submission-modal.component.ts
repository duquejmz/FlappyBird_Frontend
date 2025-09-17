import { Component, EventEmitter, Input, Output, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-score-submission-modal',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="modal-overlay" (click)="onClose()">
      <div class="modal-content" (click)="$event.stopPropagation()">
        <div class="modal-header">
          <h2 class="modal-title">¡Excelente Puntuación!</h2>
          <div class="score-display">Puntuación: {{ score }}</div>
        </div>

        <div class="modal-body">
          <div class="form-group">
            <label for="alias" class="form-label">Ingresa tu alias:</label>
            <input
              type="text"
              id="alias"
              [(ngModel)]="alias"
              class="form-input"
              placeholder="Tu nombre o alias"
              maxlength="20"
              (keydown.enter)="onSubmit()"
              #aliasInput
            />
          </div>

          <div class="form-actions">
            <button
              class="btn btn-primary"
              (click)="onSubmit()"
              [disabled]="!alias.trim() || isSubmitting">
              <span *ngIf="!isSubmitting">Enviar Puntuación</span>
              <span *ngIf="isSubmitting">Enviando...</span>
            </button>

            <button
              class="btn btn-secondary"
              (click)="onSkip()"
              [disabled]="isSubmitting">
              Saltar
            </button>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .modal-overlay {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: rgba(0, 0, 0, 0.8);
      display: flex;
      justify-content: center;
      align-items: center;
      z-index: 1000;
    }

    .modal-content {
      background: #FAD5A5;
      border: 4px solid #333;
      border-radius: 12px;
      padding: 30px;
      min-width: 320px;
      max-width: 500px;
      box-shadow: 0 8px 0 #999;
      animation: modalSlideIn 0.3s ease-out;
    }

    @keyframes modalSlideIn {
      from {
        opacity: 0;
        transform: translateY(-50px) scale(0.9);
      }
      to {
        opacity: 1;
        transform: translateY(0) scale(1);
      }
    }

    .modal-header {
      text-align: center;
      margin-bottom: 25px;
    }

    .modal-title {
      font-family: 'Arial Black', Arial, sans-serif;
      font-size: 24px;
      font-weight: 900;
      color: #D35400;
      text-shadow: 2px 2px 0px white;
      margin: 0 0 15px 0;
    }

    .score-display {
      font-family: 'Arial Black', Arial, sans-serif;
      font-size: 20px;
      font-weight: 900;
      color: #FF6B35;
      text-shadow: 2px 2px 0px white;
    }

    .modal-body {
      text-align: center;
    }

    .form-group {
      margin-bottom: 25px;
    }

    .form-label {
      display: block;
      font-family: 'Arial Black', Arial, sans-serif;
      font-size: 16px;
      font-weight: 900;
      color: #333;
      margin-bottom: 10px;
    }

    .form-input {
      width: 100%;
      padding: 12px 16px;
      border: 3px solid #333;
      border-radius: 8px;
      font-family: 'Arial Black', Arial, sans-serif;
      font-size: 16px;
      font-weight: 900;
      color: #333;
      background: white;
      box-shadow: inset 0 2px 0 #999;
      transition: all 0.1s ease;
    }

    .form-input:focus {
      outline: none;
      border-color: #FF6B35;
      box-shadow: inset 0 2px 0 #999, 0 0 0 3px rgba(255, 107, 53, 0.3);
    }

    .form-actions {
      display: flex;
      gap: 15px;
      justify-content: center;
    }

    .btn {
      padding: 12px 24px;
      border: 3px solid #333;
      border-radius: 8px;
      font-family: 'Arial Black', Arial, sans-serif;
      font-size: 14px;
      font-weight: 900;
      cursor: pointer;
      transition: all 0.1s ease;
      box-shadow: 0 4px 0 #999;
      min-width: 120px;
    }

    .btn:hover:not(:disabled) {
      transform: translateY(-2px);
      box-shadow: 0 6px 0 #999;
    }

    .btn:active:not(:disabled) {
      transform: translateY(2px);
      box-shadow: 0 2px 0 #999;
    }

    .btn:disabled {
      opacity: 0.6;
      cursor: not-allowed;
      transform: none;
    }

    .btn-primary {
      background: #4CAF50;
      color: white;
    }

    .btn-primary:hover:not(:disabled) {
      background: #45a049;
    }

    .btn-secondary {
      background: #f44336;
      color: white;
    }

    .btn-secondary:hover:not(:disabled) {
      background: #da190b;
    }

    @media (max-width: 480px) {
      .modal-content {
        margin: 20px;
        min-width: 280px;
      }

      .form-actions {
        flex-direction: column;
      }

      .btn {
        width: 100%;
      }
    }
  `]
})
export class ScoreSubmissionModalComponent implements OnInit {
  @Input() score: number = 0;
  @Input() isSubmitting: boolean = false;
  @Output() submit = new EventEmitter<{ alias: string; score: number }>();
  @Output() skip = new EventEmitter<void>();
  @Output() close = new EventEmitter<void>();

  alias: string = '';

  ngOnInit() {
    // Focus on input when modal opens
    setTimeout(() => {
      const input = document.getElementById('alias') as HTMLInputElement;
      if (input) {
        input.focus();
      }
    }, 100);
  }

  onSubmit() {
    if (this.alias.trim() && !this.isSubmitting) {
      this.submit.emit({ alias: this.alias.trim(), score: this.score });
    }
  }

  onSkip() {
    if (!this.isSubmitting) {
      this.skip.emit();
    }
  }

  onClose() {
    if (!this.isSubmitting) {
      this.close.emit();
    }
  }
}
