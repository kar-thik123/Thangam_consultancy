import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/home/home.component').then(m => m.HomeComponent),
    title: 'Thangam Consulting – ISO Certification & Training | Coimbatore'
  },
  {
    path: 'about',
    loadComponent: () => import('./pages/about/about.component').then(m => m.AboutComponent),
    title: 'About Us – Thangam Consulting'
  },
  {
    path: 'services',
    loadComponent: () => import('./pages/services/services.component').then(m => m.ServicesComponent),
    title: 'ISO Certification Services – Thangam Consulting'
  },
  {
    path: 'value-added',
    loadComponent: () => import('./pages/value-added/value-added.component').then(m => m.ValueAddedComponent),
    title: 'Value Added Services – Thangam Consulting'
  },
  {
    path: 'blog',
    loadComponent: () => import('./pages/blog/blog.component').then(m => m.BlogComponent),
    title: 'Blog – ISO Insights | Thangam Consulting'
  },
  {
    path: 'blog/:slug',
    loadComponent: () => import('./pages/blog-post/blog-post.component').then(m => m.BlogPostComponent),
    title: 'Blog Post – Thangam Consulting'
  },
  {
    path: 'contact',
    loadComponent: () => import('./pages/contact/contact.component').then(m => m.ContactComponent),
    title: 'Contact Us – Thangam Consulting'
  },
  {
    path: '**',
    redirectTo: ''
  }
];
