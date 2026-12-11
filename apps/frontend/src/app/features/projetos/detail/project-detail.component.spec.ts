import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { ActivatedRoute, convertToParamMap } from '@angular/router';
import { of } from 'rxjs';

import { CopyService } from '@app/core/i18n/services/copy.service';
import { ContentService } from '@app/core/data-access/sanity/service/content.service';
import { FALLBACK_PROJECTS } from '@app/core/data-access/sanity/fallback/projects.fallback';
import { createContentServiceMock } from '@app/testing/mocks/content-service.mock';
import { ProjectDetailComponent } from './project-detail.component';

describe('ProjectDetailComponent', () => {
  beforeEach(() => {
    localStorage.removeItem('portifolio-locale');
  });

  it('shows loading then project', () => {
    TestBed.configureTestingModule({
      imports: [ProjectDetailComponent],
      providers: [
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ slug: FALLBACK_PROJECTS[0].slug })) },
        },
        { provide: ContentService, useValue: createContentServiceMock() },
      ],
    });
    const fixture = TestBed.createComponent(ProjectDetailComponent);
    TestBed.inject(CopyService).setLocale('pt');
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain(FALLBACK_PROJECTS[0].title);
  });

  it('shows not found', async () => {
    TestBed.configureTestingModule({
      imports: [ProjectDetailComponent],
      providers: [
        provideRouter([]),
        { provide: ActivatedRoute, useValue: { paramMap: of(convertToParamMap({ slug: 'x' })) } },
        {
          provide: ContentService,
          useValue: createContentServiceMock({ projectBySlug: null }),
        },
      ],
    });
    const copy = TestBed.inject(CopyService);
    copy.setLocale('pt');
    const fixture = TestBed.createComponent(ProjectDetailComponent);
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain(copy.t('projects.notFoundTitle'));
  });
});