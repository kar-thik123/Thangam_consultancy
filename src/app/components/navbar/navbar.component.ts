import { Component, HostListener, OnInit } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { DataService } from '../../services/data.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, CommonModule],
  templateUrl: './navbar.component.html'
})
export class NavbarComponent implements OnInit {
  mobOpen = false;
  navShadow = false;

  constructor(public data: DataService) {}

  ngOnInit() {}

  toggleMob() { this.mobOpen = !this.mobOpen; }
  closeMenu() { this.mobOpen = false; }

  @HostListener('window:scroll')
  onScroll() {
    this.navShadow = window.scrollY > 10;
  }
}
