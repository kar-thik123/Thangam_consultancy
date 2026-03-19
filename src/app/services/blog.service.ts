import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { catchError, map } from 'rxjs/operators';

export interface Blog {
  slug: string;
  title: string;
  intro: string;
  section1_title: string;
  section1_content: string;
  section2_title: string;
  section2_content: string;
  points: string[];
  image: string;
  date: string;
}

interface RawBlogRow {
  slug?: string;
  title?: string;
  intro?: string;
  section1_title?: string;
  section1_content?: string;
  section2_title?: string;
  section2_content?: string;
  points?: string;
  image?: string;
  date?: string;
}

@Injectable({ providedIn: 'root' })
export class BlogService {
  private readonly opensheetUrl = 'https://opensheet.elk.sh/1JfQeOsHI128-hNVmQUchF6ahY2aKgI5q6ldMNRHIhnE/Blog';
  private readonly gvizUrl = 'https://docs.google.com/spreadsheets/d/1JfQeOsHI128-hNVmQUchF6ahY2aKgI5q6ldMNRHIhnE/gviz/tq?tqx=out:json&sheet=Blog';

  private readonly cacheKey = 'thangam_blog_cache_v1';
  private readonly cacheTTL = 5 * 60 * 1000; // 5 minutes
  private lastFetch = 0;
  private readonly blogsSubject = new BehaviorSubject<Blog[]>([]);
  readonly blogs$ = this.blogsSubject.asObservable();
  isUpdating = false;

  constructor(private http: HttpClient) {
    // Do not auto-start fetch in constructor; call initialize explicitly for app startup.
  }

  initialize(): void {
    const saved = this.readCache();
    if (saved.length) {
      this.blogsSubject.next(saved);
    }
    this.fetchLatest();
  }

  getCurrentBlogs(): Blog[] {
    return this.blogsSubject.getValue();
  }

  getBlogs(): Observable<Blog[]> {
    return this.blogs$;
  }

  getBlogBySlug(slug: string): Observable<Blog | undefined> {
    return this.blogs$.pipe(map(blogs => blogs.find(blog => blog.slug === slug)));
  }

  fetchLatest(force = false): void {
    // Only skip if not forced and a fetch is already in progress or happened recently
    // BUT we want to ensure at least one background fetch happens on app start.
    if (!force && this.isUpdating) return;
    
    this.isUpdating = true;
    const url = this.opensheetUrl;
    
    this.http.get<RawBlogRow[]>(url).pipe(
      map(rows => this.toBlogs(rows)),
      catchError(() => this.fetchViaGviz()),
      catchError(err => {
        console.warn('BlogService refresh failed', err);
        return of([] as Blog[]);
      })
    ).subscribe({
      next: latest => {
        this.isUpdating = false;
        if (latest.length > 0) {
          // ALWAYS overwrite with latest data to handle edits, deletions, and new posts
          this.blogsSubject.next(latest);
          this.saveCache(latest);
          this.lastFetch = Date.now();
        }
      },
      error: err => {
        this.isUpdating = false;
        console.warn('BlogService fetch error', err);
      }
    });
  }

  private fetchViaGviz(): Observable<Blog[]> {
    return this.http.get(this.gvizUrl, { responseType: 'text' as const }).pipe(
      map(text => this.parseGvizText(text)),
      map(rows => this.toBlogs(rows)),
      catchError(err => {
        console.error('BlogService gviz fallback failed', err);
        return of([] as Blog[]);
      })
    );
  }

  private mapRow(row: RawBlogRow): Blog {
    return {
      slug: (row.slug || '').trim(),
      title: (row.title || '').trim(),
      intro: (row.intro || '').trim(),
      section1_title: (row.section1_title || '').trim(),
      section1_content: (row.section1_content || '').trim(),
      section2_title: (row.section2_title || '').trim(),
      section2_content: (row.section2_content || '').trim(),
      points: (row.points || '')
        .split(',')
        .map(point => point.trim())
        .filter(Boolean),
      image: (row.image || '').trim(),
      date: (row.date || '').trim()
    };
  }

  private toBlogs(rows: RawBlogRow[] | undefined): Blog[] {
    return (rows || []).map(r => this.mapRow(r)).filter(r => !!r.slug);
  }


  private readCache(): Blog[] {
    try {
      const raw = localStorage.getItem(this.cacheKey);
      if (!raw) return [];
      const parsed = JSON.parse(raw) as Blog[];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  private saveCache(blogs: Blog[]): void {
    try {
      localStorage.setItem(this.cacheKey, JSON.stringify(blogs));
    } catch {
      // ignore localStorage write failures
    }
  }

  private parseGvizText(text: string): RawBlogRow[] {
    const raw = text.replace(/^\s*\/\*[\s\S]*?\*\/\s*/, '');
    const start = raw.indexOf('(');
    const end = raw.lastIndexOf(')');
    if (start === -1 || end === -1) return [];
    const payload = raw.slice(start + 1, end);
    let json: any;
    try { json = JSON.parse(payload); } catch { return []; }
    const cols: string[] = (json.table?.cols || []).map((c: any) => (c.label || '').trim());
    const rows: RawBlogRow[] = [];
    for (const row of (json.table?.rows || [])) {
      const values = (row?.c || []).map((cell: any) => (cell?.v ?? '').toString());
      const item: any = {};
      cols.forEach((col, i) => item[col] = values[i] ?? '');
      rows.push(item);
    }
    return rows;
  }
}
