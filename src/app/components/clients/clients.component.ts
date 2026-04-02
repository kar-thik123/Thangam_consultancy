import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataService } from '../../services/data.service';

@Component({
  selector: 'app-clients',
  standalone: true,
  imports: [CommonModule],
  styles: [`
    .client-logo-card {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      background: #fff;
      border: 1px solid #e8e0d0;
      border-radius: 14px;
      padding: 14px 20px;
      min-width: 160px;
      height: 90px;
      margin: 0 12px;
      box-shadow: 0 2px 12px rgba(0,0,0,0.06);
      transition: box-shadow 0.25s, transform 0.25s;
      flex-shrink: 0;
    }
    .client-logo-card:hover {
      box-shadow: 0 6px 24px rgba(0,0,0,0.12);
      transform: translateY(-3px);
    }
    .client-logo-card img {
      max-width: 120px;
      max-height: 55px;
      width: 100%;
      height: 100%;
      object-fit: contain;
      filter: grayscale(20%);
      transition: filter 0.3s;
    }
    .client-logo-card:hover img {
      filter: grayscale(0%);
    }
    .client-logo-card .client-name {
      font-size: 0.68rem;
      color: #888;
      margin-top: 6px;
      text-align: center;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      max-width: 130px;
    }
  `],
  template: `
    <section class="clients">
      <div class="container">
        <div class="clients-header reveal">
          <span class="section-tag">Our Clients</span>
          <h2 class="section-title">Trusted by <span style="color:var(--gold-light)">Leading Businesses</span></h2>
          <p class="clients-sub">Engineering · Automobile · Food Processing · Manufacturing · Textile</p>
        </div>
      </div>

      <!-- Row 1 -->
      <div class="marquee-wrapper">
        <div class="marquee-track">
          <ng-container *ngFor="let pass of [1,2]">
            <div class="client-logo-card" *ngFor="let c of data.clientsRow1">
              <img [src]="c.logo" [alt]="c.name + ' logo'"
                   loading="lazy" decoding="async"
                   (error)="onImgError($event, c.initials, c.color)">
              <div class="client-name">{{ c.name }}</div>
            </div>
          </ng-container>
        </div>
      </div>

      <!-- Row 2 -->
      <div class="marquee-wrapper">
        <div class="marquee-track rev">
          <ng-container *ngFor="let pass of [1,2]">
            <div class="client-logo-card" *ngFor="let c of data.clientsRow2">
              <img [src]="c.logo" [alt]="c.name + ' logo'"
                   loading="lazy" decoding="async"
                   (error)="onImgError($event, c.initials, c.color)">
              <div class="client-name">{{ c.name }}</div>
            </div>
          </ng-container>
        </div>
      </div>
    </section>
  `
})
export class ClientsComponent {
  constructor(public data: DataService) {}

  /** Graceful fallback: replace broken image with a coloured SVG monogram */
  onImgError(event: Event, initials: string, color: string) {
    const img = event.target as HTMLImageElement;
    img.onerror = null;
    img.src = `data:image/svg+xml,${encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" width="120" height="55" viewBox="0 0 120 55">
        <rect width="120" height="55" rx="8" fill="${color}22"/>
        <text x="60" y="34" font-family="Arial,sans-serif" font-size="18" font-weight="700"
              fill="${color}" text-anchor="middle" dominant-baseline="middle">${initials}</text>
      </svg>`
    )}`;
  }
}
