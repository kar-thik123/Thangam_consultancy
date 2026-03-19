import { Component, AfterViewInit, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PageHeroComponent } from '../../components/page-hero/page-hero.component';
import { CtaComponent } from '../../components/cta/cta.component';
import { DataService } from '../../services/data.service';
import { ScrollRevealService } from '../../services/scroll-reveal.service';
import { Meta, Title } from '@angular/platform-browser';

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [CommonModule, PageHeroComponent, CtaComponent],
  templateUrl: './services.component.html'
})
export class ServicesComponent implements OnInit, AfterViewInit {
  constructor(
    public data: DataService,
    private reveal: ScrollRevealService,
    private meta: Meta,
    private title: Title
  ) {}

  ngOnInit() {
    this.title.setTitle('ISO Certification Services – Thangam Consulting');
    this.meta.updateTag({ name: 'description', content: 'Comprehensive ISO certification services in Coimbatore. Gap analysis, documentation, and training for ISO 9001, 14001, 45001, 22000, 27001 and more.' });
  }

  ngAfterViewInit() { setTimeout(() => this.reveal.init(), 200); }
}
