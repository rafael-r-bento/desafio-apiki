import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HttpResponse } from '@angular/common/http';
import { Post, PostsService } from '../posts.service';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
  providers: [PostsService],
})
export class HomeComponent {
  items: Post[] = [];
  showLoadButton = false;
  pageCount = 0;

  private postsService = inject(PostsService);

  constructor() {
    this.showPosts();
  }

  showPosts(): void {
    this.postsService.getAllPosts(this.pageCount + 1).subscribe((response: HttpResponse<Post[]>) => {
      if (Array.isArray(response.body)) {
        this.items.push(...response.body);
      }
      this.pageCount++;
      const totalPages = Number(response.headers.get('x-wp-totalpages'));
      if (totalPages) {
        this.showLoadButton = this.pageCount + 1 <= totalPages ? true : false;
      }
    });
  }
}
