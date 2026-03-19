import { Component, AfterViewInit, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { PageHeroComponent } from '../../components/page-hero/page-hero.component';
import { CtaComponent } from '../../components/cta/cta.component';
import { ScrollRevealService } from '../../services/scroll-reveal.service';
import { Meta, Title } from '@angular/platform-browser';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule, RouterLink, PageHeroComponent, CtaComponent],
  templateUrl: './about.component.html'
})
export class AboutComponent implements OnInit, AfterViewInit {
  strengths = [
    { icon: 'fas fa-award',          title: 'Industry Experience',   desc: 'Deep expertise across 8+ industries, from automotive to food processing and service sectors.' },
    { icon: 'fas fa-route',          title: 'End-to-End Support',    desc: 'From gap analysis and documentation to training, internal audits, and final certification.' },
    { icon: 'fas fa-graduation-cap', title: 'Customized Training',   desc: 'Training programs tailored to your team and industry-specific requirements.' },
    { icon: 'fas fa-flask',          title: 'NABL Accredited Testing',desc: 'Environmental monitoring under NABL 17025 accreditation for reliable results.' }
  ];

  constructor(
    private reveal: ScrollRevealService,
    private meta: Meta,
    private title: Title
  ) {}

  ngOnInit() {
    this.title.setTitle('About Us – Thangam Consulting');
    this.meta.updateTag({ name: 'description', content: 'Learn about Thangam Consulting, a leading ISO consultancy in Coimbatore with expertise across 8+ industries and 11+ standards.' });
  }
  ngAfterViewInit() { setTimeout(() => this.reveal.init(), 200); }
}
