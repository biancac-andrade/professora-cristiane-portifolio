import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ContentService } from '@app/core/data-access/sanity/service/content.service';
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
  private readonly content = inject(ContentService);

  readonly profile = toSignal(this.content.getTeacherProfile(), {
    initialValue: FALLBACK_TEACHER_PROFILE,
  });
}