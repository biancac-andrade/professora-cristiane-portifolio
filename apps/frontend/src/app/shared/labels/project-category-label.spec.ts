import { TestBed } from '@angular/core/testing';

import { CopyService } from '@app/core/i18n/services/copy.service';
import { projectCategoryLabel } from './project-category-label';

describe('projectCategoryLabel', () => {
  let copy: CopyService;

  beforeEach(() => {
    localStorage.removeItem('portifolio-locale');
    TestBed.configureTestingModule({});
    copy = TestBed.inject(CopyService);
  });

  it('returns translated label', () => {
    expect(projectCategoryLabel('ciencias', copy)).toBe('Ciências');
    copy.setLocale('en');
    expect(projectCategoryLabel('ciencias', copy)).toBe('Science');
  });

  it('returns slug for unknown category', () => {
    expect(projectCategoryLabel('desconhecida' as never, copy)).toBe('category.desconhecida');
  });
});