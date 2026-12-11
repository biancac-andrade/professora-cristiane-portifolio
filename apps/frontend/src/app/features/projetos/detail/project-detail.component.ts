import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ProjectCategory } from '@portifolocris/shared';
import { switchMap } from 'rxjs';
import { ContentService } from '@app/core/data-access/sanity/service/content.service';
import { CopyPipe } from '@app/core/i18n/pipes/copy.pipe';
import { CopyService } from '@app/core/i18n/services/copy.service';
import { projectCategoryLabel } from '@app/shared/labels/project-category-label';

@Component({
  selector: 'app-project-detail',
  standalone: true,
  imports: [RouterLink, CopyPipe],
  templateUrl: './project-detail.component.html',
  styleUrl: './project-detail.component.scss',
})
export class ProjectDetailComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly content = inject(ContentService);
  readonly copy = inject(CopyService);

  readonly project = toSignal(
    this.route.paramMap.pipe(
      switchMap((params) => this.content.getProjectBySlug(params.get('slug'))),
    ),
  );

  categoryLabel(category: Exclude<ProjectCategory, 'todos'>): string {
    return projectCategoryLabel(category, this.copy);
  }
}