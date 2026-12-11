import { TestBed } from '@angular/core/testing';

import { ContentService } from '@app/core/data-access/sanity/service/content.service';
import { FALLBACK_CLASSES } from '@app/core/data-access/sanity/fallback/classes.fallback';
import { createContentServiceMock } from '@app/testing/mocks/content-service.mock';
import { AulasComponent } from './aulas.component';

describe('AulasComponent', () => {
  beforeEach(async () => {
    localStorage.removeItem('portifolio-locale');
    await TestBed.configureTestingModule({
      imports: [AulasComponent],
      providers: [{ provide: ContentService, useValue: createContentServiceMock() }],
    }).compileComponents();
  });

  it('lists classes and opens modal', () => {
    const fixture = TestBed.createComponent(AulasComponent);
    const component = fixture.componentInstance;
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain(FALLBACK_CLASSES[0].title);

    component.openVideo(FALLBACK_CLASSES[0]);
    fixture.detectChanges();
    expect(component.activeClass()?.title).toBe(FALLBACK_CLASSES[0].title);

    component.closeVideo();
    expect(component.activeClass()).toBeNull();
  });

  it('formats embed and material helpers', () => {
    const fixture = TestBed.createComponent(AulasComponent);
    const component = fixture.componentInstance;
    const lesson = { ...FALLBACK_CLASSES[0], supportMaterialUrl: 'https://f.pdf', supportMaterialFilename: 'f.pdf' };
    expect(component.hasMaterial(lesson)).toBeTrue();
    expect(component.materialActionLabel(lesson)).toContain('f.pdf');
    expect(component.embedUrl('abc').toString()).toContain('abc');
    expect(component.hasMaterial({ ...lesson, supportMaterialUrl: undefined })).toBeFalse();
    expect(component.materialActionLabel({ ...lesson, supportMaterialFilename: undefined })).toBe('Baixar material');
  });
});