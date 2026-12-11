import { Component, input } from '@angular/core';

export type PageIntroTitleSize = 'hero' | 'eyebrow';

@Component({
  selector: 'app-page-intro',
  standalone: true,
  templateUrl: './page-intro.component.html',
  styleUrl: './page-intro.component.scss',
})
export class PageIntroComponent {
  readonly title = input.required<string>();
  readonly anchorId = input<string>();
  readonly titleSize = input<PageIntroTitleSize>('hero');
}