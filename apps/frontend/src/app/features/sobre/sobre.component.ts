import { Component } from '@angular/core';
import { FALLBACK_TEACHER_PROFILE } from '@app/core/data-access/sanity/fallback/teacher-profile.fallback';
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
  readonly profile = FALLBACK_TEACHER_PROFILE;
}