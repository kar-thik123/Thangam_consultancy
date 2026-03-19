import { Component, OnInit, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, ActivatedRoute } from '@angular/router';
import { PageHeroComponent } from '../../components/page-hero/page-hero.component';
import { CtaComponent } from '../../components/cta/cta.component';
import { BlogService, Blog } from '../../services/blog.service';
import { ScrollRevealService } from '../../services/scroll-reveal.service';
import { Meta, Title } from '@angular/platform-browser';

@Component({
  selector: 'app-blog-post',
  standalone: true,
  imports: [CommonModule, RouterLink, PageHeroComponent, CtaComponent],
  templateUrl: './blog-post.component.html'
})
export class BlogPostComponent implements OnInit, AfterViewInit {
  post: Blog | undefined;
  error = '';
  otherPosts: Blog[] = [];

  constructor(
    public blogService: BlogService,
    private route: ActivatedRoute,
    private reveal: ScrollRevealService,
    private meta: Meta,
    private title: Title
  ) {}

  ngOnInit() {
    const slug = this.route.snapshot.paramMap.get('slug') || '';
    this.blogService.getBlogs().subscribe({
      next: blogs => {
        this.post = blogs.find(b => b.slug === slug);
        this.otherPosts = blogs.filter(b => b.slug !== slug);
        if (this.post) {
          this.title.setTitle(`${this.post.title} – Thangam Consulting`);
          this.meta.updateTag({ name: 'description', content: this.post.intro });
          this.meta.updateTag({ property: 'og:title', content: this.post.title });
          this.meta.updateTag({ property: 'og:image', content: this.post.image });
        }
      },
      error: () => {
        this.error = 'Unable to load the article. Ensure the Google Sheet is shared and accessible (Anyone with the link can view).';
      }
    });
  }

  ngAfterViewInit() { setTimeout(() => this.reveal.init(), 200); }
}
