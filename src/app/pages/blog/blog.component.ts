import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { PageHeroComponent } from '../../components/page-hero/page-hero.component';
import { CtaComponent } from '../../components/cta/cta.component';
import { ScrollRevealService } from '../../services/scroll-reveal.service';
import { BlogService, Blog } from '../../services/blog.service';
import { Subscription } from 'rxjs';
import { Meta, Title } from '@angular/platform-browser';

@Component({
  selector: 'app-blog',
  standalone: true,
  imports: [CommonModule, RouterLink, PageHeroComponent, CtaComponent],
  templateUrl: './blog.component.html'
})
export class BlogComponent implements OnInit, OnDestroy {
  allBlogs: Blog[] = [];
  pagedBlogs: Blog[] = [];
  error = '';
  
  currentPage = 1;
  pageSize = 6;
  totalPages = 1;

  private sub: Subscription | null = null;

  constructor(
    public blogService: BlogService,
    private reveal: ScrollRevealService,
    private meta: Meta,
    private title: Title
  ) {}

  isFirstLoad = true;

  ngOnInit() {
    this.title.setTitle('Knowledge Hub – Thangam Consulting Blog');
    this.meta.updateTag({ name: 'description', content: 'Stay updated with the latest insights on ISO standards, industrial compliance, quality management, and business training by Thangam Consulting.' });

    // Single subscription — BehaviorSubject emits cached data immediately, then fresh data
    this.sub = this.blogService.getBlogs().subscribe({
      next: blogs => {
        if (!blogs.length) return;
        
        const isUpdate = this.allBlogs.length > 0;
        this.allBlogs = blogs;
        this.totalPages = Math.ceil(this.allBlogs.length / this.pageSize);
        this.updatePage(isUpdate);
      },
      error: () => {
        this.error = 'Unable to load blog posts. Please ensure the Google Sheet is published and accessible.';
      }
    });
  }

  updatePage(isBackgroundUpdate = false) {
    const start = (this.currentPage - 1) * this.pageSize;
    const newPaged = this.allBlogs.slice(start, start + this.pageSize);
    
    // Prevent flickering if data is identical during background sync
    if (JSON.stringify(newPaged) === JSON.stringify(this.pagedBlogs)) return;
    
    this.pagedBlogs = newPaged;
    
    if (this.pagedBlogs.length) {
      // Small delay to allow DOM to settle for ScrollReveal
      setTimeout(() => {
        this.reveal.init();
        if (this.isFirstLoad) {
          this.isFirstLoad = false;
        }
      }, 100);

      if (!isBackgroundUpdate) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  }

  nextPage() {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
      this.updatePage();
    }
  }

  prevPage() {
    if (this.currentPage > 1) {
      this.currentPage--;
      this.updatePage();
    }
  }

  trackBySlug(_index: number, blog: Blog): string {
    return blog.slug;
  }

  ngOnDestroy() {
    this.sub?.unsubscribe();
  }
}
