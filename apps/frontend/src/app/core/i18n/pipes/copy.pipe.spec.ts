import { TestBed } from '@angular/core/testing';

import { CopyPipe } from './copy.pipe';
import { CopyService } from '../services/copy.service';

describe('CopyPipe', () => {
  let pipe: CopyPipe;

  beforeEach(() => {
    localStorage.removeItem('portifolio-locale');
    TestBed.configureTestingModule({});
    TestBed.inject(CopyService);
    pipe = TestBed.runInInjectionContext(() => new CopyPipe());
  });

  it('translates keys', () => {
    expect(pipe.transform('home.ctaProjects')).toBe('Ver Projetos');
  });
});