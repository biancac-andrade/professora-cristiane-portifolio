import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { ContentService } from '@app/core/data-access/sanity/service/content.service';
import { FALLBACK_TEACHER_PROFILE } from '@app/core/data-access/sanity/fallback/teacher-profile.fallback';
import { CopyPipe } from '@app/core/i18n/pipes/copy.pipe';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, CopyPipe],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent {
  private readonly content = inject(ContentService);

  readonly profile = toSignal(this.content.getTeacherProfile(), {
    initialValue: FALLBACK_TEACHER_PROFILE,
  });
}