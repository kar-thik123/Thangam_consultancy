import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-page-hero',
  standalone: true,
  imports: [RouterLink, CommonModule],
  template: `
    <div class="page-hero">
      <img [src]="image" [alt]="title" class="page-hero-img" fetchpriority="high" loading="eager">
      <div class="container page-hero-content">
        <div class="breadcrumb">
          <a routerLink="/">Home</a>
          <span style="margin:0 6px;opacity:.4">›</span>
          <span>{{ breadcrumb }}</span>
        </div>
        <h1 class="page-hero-title">{{ title }}</h1>
        <p class="page-hero-sub" *ngIf="subtitle">{{ subtitle }}</p>
      </div>
    </div>
  `
})
export class PageHeroComponent {
  @Input() title = '';
  @Input() subtitle = '';
  @Input() breadcrumb = '';
  @Input() image = 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=1600&q=80';
}
