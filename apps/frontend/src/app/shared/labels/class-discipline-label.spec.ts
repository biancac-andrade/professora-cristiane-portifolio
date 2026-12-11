import { TestBed } from '@angular/core/testing';

import { CopyService } from '@app/core/i18n/services/copy.service';
import { classDisciplineLabel } from './class-discipline-label';

describe('classDisciplineLabel', () => {
  let copy: CopyService;

  beforeEach(() => {
    localStorage.removeItem('portifolio-locale');
    TestBed.configureTestingModule({});
    copy = TestBed.inject(CopyService);
  });

  it('returns translated label', () => {
    expect(classDisciplineLabel('didatica', copy)).toBe('Didática');
    copy.setLocale('en');
    expect(classDisciplineLabel('didatica', copy)).toBe('Didactics');
  });

  it('returns value when unknown', () => {
    expect(classDisciplineLabel('desconhecida' as never, copy)).toBe('discipline.desconhecida');
  });
});