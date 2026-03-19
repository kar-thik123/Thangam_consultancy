import { Component, AfterViewInit, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PageHeroComponent } from '../../components/page-hero/page-hero.component';
import { CtaComponent } from '../../components/cta/cta.component';
import { DataService } from '../../services/data.service';
import { ScrollRevealService } from '../../services/scroll-reveal.service';
import { Meta, Title } from '@angular/platform-browser';

@Component({
  selector: 'app-value-added',
  standalone: true,
  imports: [CommonModule, PageHeroComponent, CtaComponent],
  templateUrl: './value-added.component.html'
})
export class ValueAddedComponent implements OnInit, AfterViewInit {
  constructor(
    public data: DataService,
    private reveal: ScrollRevealService,
    private meta: Meta,
    private title: Title
  ) {}

  ngOnInit() {
    this.title.setTitle('Value Added Services – Thangam Consulting');
    this.meta.updateTag({ name: 'description', content: 'Value-added services including SA8000, SEDEX compliance, Pollution Control Board (PCB) certification, and 5S training in Coimbatore.' });
  }

  ngAfterViewInit() { setTimeout(() => this.reveal.init(), 200); }
}
