import { Component, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { ClassDiscipline, RecordedClass } from '@portifolocris/shared';
import { ContentService } from '@app/core/data-access/sanity/service/content.service';
import { CopyPipe } from '@app/core/i18n/pipes/copy.pipe';
import { CopyService } from '@app/core/i18n/services/copy.service';
import { PageIntroComponent } from '@app/shared/ui/page-intro/page-intro.component';
import { classDisciplineLabel } from '@app/shared/labels/class-discipline-label';

@Component({
  selector: 'app-aulas',
  standalone: true,
  imports: [PageIntroComponent, CopyPipe],
  templateUrl: './aulas.component.html',
  styleUrl: './aulas.component.scss',
})
export class AulasComponent {
  private readonly sanitizer = inject(DomSanitizer);
  private readonly content = inject(ContentService);
  readonly copy = inject(CopyService);

  readonly classes = toSignal(this.content.listClasses(), { initialValue: [] });
  readonly activeClass = signal<RecordedClass | null>(null);

  disciplineLabel(discipline: ClassDiscipline): string {
    return classDisciplineLabel(discipline, this.copy);
  }

  openVideo(recordedClass: RecordedClass): void {
    this.activeClass.set(recordedClass);
  }

  closeVideo(): void {
    this.activeClass.set(null);
  }

  embedUrl(youtubeId: string): SafeResourceUrl {
    return this.sanitizer.bypassSecurityTrustResourceUrl(
      `https://www.youtube.com/embed/${youtubeId}`,
    );
  }

  hasMaterial(lesson: RecordedClass): boolean {
    return Boolean(lesson.supportMaterialUrl);
  }

  materialActionLabel(lesson: RecordedClass): string {
    const name = lesson.supportMaterialFilename;
    return name
      ? this.copy.t('classes.downloadNamed', { name })
      : this.copy.t('classes.downloadMaterial');
  }
}