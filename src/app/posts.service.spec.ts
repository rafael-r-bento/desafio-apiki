import { TestBed } from '@angular/core/testing';
import { HttpClient } from '@angular/common/http';

import { PostsService } from './posts.service';

describe('PostsService', () => {
  let httpClientSpy: jasmine.SpyObj<HttpClient>;
  let service: PostsService;

  beforeEach(() => {
    httpClientSpy = jasmine.createSpyObj('HttpClient', ['get']);
    TestBed.configureTestingModule({
      providers: [
        PostsService,
        {
          provide: HttpClient,
          useValue: httpClientSpy,
        },
      ],
    });
    httpClientSpy = TestBed.inject(HttpClient) as jasmine.SpyObj<HttpClient>;
    service = TestBed.inject(PostsService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should fetch all posts', () => {
    const nextPageCount = 1;

    service.getAllPosts(nextPageCount).subscribe((response) => {
      expect(response.status).toBe(200);
      expect(response.body).toBeTruthy();
      expect(response.body?.length).toBeGreaterThan(0);
    });
  });

  it('should fetch post by slug', () => {
    const slug = 'test-slug';

    service.getPostBySlug(slug).subscribe((posts) => {
      expect(posts.length).toBe(1);
      expect(posts[0].slug).toBe(slug);
      expect(posts[0].title.rendered).toBe('Test Title');
    });
  });
});
