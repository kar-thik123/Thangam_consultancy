import { Component, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { HeroComponent } from '../../components/hero/hero.component';
import { ClientsComponent } from '../../components/clients/clients.component';
import { CtaComponent } from '../../components/cta/cta.component';
import { DataService } from '../../services/data.service';
import { ScrollRevealService } from '../../services/scroll-reveal.service';
import { Meta, Title } from '@angular/platform-browser';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink, HeroComponent, ClientsComponent, CtaComponent],
  templateUrl: './home.component.html'
})
export class HomeComponent implements AfterViewInit {
  heroServices = this.data.services.slice(0, 6);

  constructor(
    public data: DataService,
    private reveal: ScrollRevealService,
    private meta: Meta,
    private title: Title
  ) {}

  ngOnInit() {
    this.title.setTitle('Thangam Consulting – ISO Certification & Training | Coimbatore');
    this.meta.updateTag({ name: 'description', content: 'Expert ISO certification consultancy and training in Coimbatore. Specialized in ISO 9001, 14001, 45001, 22000, 27001, and IATF 16949 compliance.' });
    this.meta.updateTag({ property: 'og:title', content: 'Thangam Consulting – ISO Certification & Training' });
  }
  ngAfterViewInit() {
    setTimeout(() => this.reveal.init(), 200);
  }
}
