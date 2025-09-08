import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { DatePipe } from '@angular/common';
import { Post, PostsService } from '../posts.service';
import { ShareButtonComponent } from '../share-button/share-button.component';

@Component({
  selector: 'app-post',
  imports: [ShareButtonComponent, DatePipe],
  templateUrl: './post.component.html',
  styleUrl: './post.component.css',
  providers: [PostsService],
})
export class PostComponent {
  item?: Post;

  private route = inject(ActivatedRoute);
  private postsService = inject(PostsService);

  constructor() {
    const pageSlug = this.route.snapshot.paramMap.get('page');
    this.showPost(pageSlug);
  }

  showPost(slug: string | null): void {
    this.postsService.getPostBySlug(slug).subscribe((response: Post[]) => {
      this.item = response[0];
    });
  }
}
