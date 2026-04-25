import { Component } from '@angular/core';

@Component({
  selector: 'app-skeleton-card',
  standalone: true,
  template: `
    <div class="skeleton-card">
      <div class="skeleton-image skeleton"></div>
      <div class="skeleton-body">
        <div class="skeleton-title skeleton"></div>
        <div class="skeleton-text skeleton"></div>
      </div>
    </div>
  `,
  styles: [`
    .skeleton-card {
      background: white;
      border-radius: var(--radius-lg);
      overflow: hidden;
      border: 1px solid var(--border-color);
      height: 300px;
      display: flex;
      flex-direction: column;
    }
    .skeleton-image {
      width: 100%;
      height: 200px;
    }
    .skeleton-body {
      padding: var(--space-sm);
      display: flex;
      flex-direction: column;
      gap: var(--space-xs);
    }
    .skeleton-title {
      width: 80%;
      height: 20px;
    }
    .skeleton-text {
      width: 40%;
      height: 14px;
    }
  `]
})
export class SkeletonCardComponent {}
