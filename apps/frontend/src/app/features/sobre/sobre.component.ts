import { Component } from '@angular/core';
import { FALLBACK_ABOUT_CONTENT } from '@app/core/data-access/sanity/fallback/about.fallback';
import { CopyPipe } from '@app/core/i18n/pipes/copy.pipe';
import { PageIntroComponent } from '@app/shared/ui/page-intro/page-intro.component';

@Component({
  selector: 'app-sobre',
  standalone: true,
  imports: [PageIntroComponent, CopyPipe],
  templateUrl: './sobre.component.html',
  styleUrl: './sobre.component.scss',
})
export class SobreComponent {
  readonly about = FALLBACK_ABOUT_CONTENT;
}
