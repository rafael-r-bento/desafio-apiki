import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Post {
  title: Title;
  slug: string;
  id: number;
  link: string;
  date: string;
  _embedded: Embedded;
  content: Content;
  excerpt: Content;
}

interface Title {
  rendered: string;
}

interface Embedded {
  author: EmbeddedAuthor[];
  'wp:featuredmedia': WpFeaturedmedia[];
}

interface EmbeddedAuthor {
  name: string;
}

interface WpFeaturedmedia {
  media_details: MediaDetails;
}

interface MediaDetails {
  sizes: Record<string, Size>;
}

interface Size {
  source_url: string;
}

interface Content {
  rendered: string;
}

@Injectable({
  providedIn: 'root',
})
export class PostsService {
  private http = inject(HttpClient);

  getAllPosts(nextPageCount: number): Observable<HttpResponse<Post[]>> {
    return this.http.get<Post[]>(
      `https://blog.apiki.com/wp-json/wp/v2/posts?_embed&categories=518&page=${nextPageCount}`,
      { observe: 'response' },
    );
  }

  getPostBySlug(slug: string | null): Observable<Post[]> {
    return this.http.get<Post[]>(`https://blog.apiki.com/wp-json/wp/v2/posts?_embed&slug=${slug}`);
  }
}
