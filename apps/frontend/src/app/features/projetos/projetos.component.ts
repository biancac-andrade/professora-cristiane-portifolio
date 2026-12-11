import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { ProjectCategory } from '@portifolocris/shared';
import { ContentService } from '@app/core/data-access/sanity/service/content.service';
import { CopyPipe } from '@app/core/i18n/pipes/copy.pipe';
import { CopyService } from '@app/core/i18n/services/copy.service';
import { PageIntroComponent } from '@app/shared/ui/page-intro/page-intro.component';
import { projectCategoryLabel } from '@app/shared/labels/project-category-label';

@Component({
  selector: 'app-projetos',
  standalone: true,
  imports: [PageIntroComponent, RouterLink, CopyPipe],
  templateUrl: './projetos.component.html',
  styleUrl: './projetos.component.scss',
})
export class ProjetosComponent {
  private readonly content = inject(ContentService);
  readonly copy = inject(CopyService);

  readonly projects = toSignal(this.content.listProjects(), { initialValue: [] });

  categoryLabel(category: Exclude<ProjectCategory, 'todos'>): string {
    return projectCategoryLabel(category, this.copy);
  }
}