import { Component, OnInit, OnDestroy } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { DataService } from '../../services/data.service';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [RouterLink, CommonModule],
  templateUrl: './hero.component.html'
})
export class HeroComponent implements OnInit, OnDestroy {
  current = 0;
  total = 3;
  private timer: any;

  slides = [
    {
      image: 'assets/images/banner/004.png?v=2',
      tag: 'ISO Consultancy',
      title: 'ISO Certification<br>Consulting',
      subtitle: 'Achieve International Standards with Expert Guidance',
      desc: 'Thangam Consulting provides professional ISO certification consultancy with structured system implementation to help organizations improve quality, compliance, and operational performance.',
      btn1: { label: 'Get Certified', link: '/contact' },
      btn2: { label: 'Contact Us',    link: '/contact' }
    },
    {
      image: 'assets/images/banner/2002.png?v=2',
      tag: 'ISO Training',
      title: 'ISO Training<br>Programs',
      subtitle: 'Customized Training for International Management Standards',
      desc: 'Practical training programs for ISO standards including ISO 9001, ISO 14001, ISO 45001, ISO 22000, ISO 27001 and other management systems.',
      btn1: { label: 'View Training', link: '/services' },
      btn2: { label: 'Enquire Now',   link: '/contact' }
    },
    {
      image: 'assets/images/banner/333.png?v=2',
      tag: 'Value Added Services',
      title: 'Compliance &<br>Value Added Services',
      subtitle: 'Supporting Businesses Beyond ISO Certification',
      desc: 'Services include internal audits, environmental compliance, regulatory approvals, and operational improvement consulting.',
      btn1: { label: 'Our Services',      link: '/value-added' },
      btn2: { label: 'Book Consultation', link: '/contact' }
    }
  ];

  constructor(public data: DataService) {}

  ngOnInit() { this.resetAuto(); }
  ngOnDestroy() { clearInterval(this.timer); }

  goTo(n: number) { this.current = n; this.resetAuto(); }
  prev() { this.current = (this.current - 1 + this.total) % this.total; this.resetAuto(); }
  next() { this.current = (this.current + 1) % this.total; this.resetAuto(); }

  private resetAuto() {
    clearInterval(this.timer);
    this.timer = setInterval(() => this.next(), 5500);
  }
}
