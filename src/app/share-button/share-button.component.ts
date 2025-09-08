import { Component, ViewChild, ViewChildren, ElementRef, HostListener, QueryList, Input } from '@angular/core';

@Component({
  selector: 'app-share-button',
  imports: [],
  templateUrl: './share-button.component.html',
  styleUrl: './share-button.component.css',
})
export class ShareButtonComponent {
  @ViewChild('shareLinks') shareLinks!: ElementRef;
  @ViewChildren('shareLinks') shareLinksElements!: QueryList<ElementRef>;
  @Input() title?: string;
  @Input() url?: string;

  @HostListener('document:click', ['$event'])
  onClick(event: MouseEvent) {
    if (!(event.target as HTMLButtonElement)?.matches('.share-button')) {
      for (let i = 0; i < this.shareLinksElements.length; i++) {
        const openDropdown = this.shareLinksElements.get(i);
        if (openDropdown?.nativeElement.classList.contains('share-content--show')) {
          openDropdown?.nativeElement.classList.remove('share-content--show');
        }
      }
    }
  }

  toggleShowContent() {
    this.shareLinks.nativeElement.classList.toggle('share-content--show');
  }
}
