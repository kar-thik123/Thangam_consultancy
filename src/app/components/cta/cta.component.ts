import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-cta',
  standalone: true,
  imports: [RouterLink, CommonModule],
  template: `
    <section class="cta">
      <div class="container">
        <div class="cta-inner reveal">
          <h2 class="cta-title">{{ title }}</h2>
          <p class="cta-sub">{{ subtitle }}</p>
          <div class="cta-btns">
            <a routerLink="/contact" class="btn-primary">{{ btnLabel }}</a>
            <a routerLink="/contact" class="btn-outline" *ngIf="btn2Label">{{ btn2Label }}</a>
          </div>
        </div>
      </div>
    </section>
  `
})
export class CtaComponent {
  @Input() title    = 'Start Your ISO Certification Journey Today';
  @Input() subtitle = 'Speak with our experts and get started.';
  @Input() btnLabel = 'Get Consultation';
  @Input() btn2Label = '';
}
