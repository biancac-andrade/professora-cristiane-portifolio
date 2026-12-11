import { TestBed } from '@angular/core/testing';

import { CopyService } from './copy.service';

describe('CopyService', () => {
  let service: CopyService;

  function injectFresh(): CopyService {
    TestBed.configureTestingModule({
      providers: [{ provide: CopyService, useFactory: () => new CopyService() }],
    });
    return TestBed.inject(CopyService);
  }

  beforeEach(() => {
    localStorage.removeItem('portifolio-locale');
    TestBed.resetTestingModule();
    service = injectFresh();
  });

  it('defaults to Portuguese', () => {
    expect(service.t('nav.about')).toBe('Sobre mim');
  });

  it('restores locale from storage', () => {
    localStorage.setItem('portifolio-locale', 'en');
    TestBed.resetTestingModule();
    service = injectFresh();
    expect(service.locale()).toBe('en');
    expect(service.t('nav.about')).toBe('About me');
  });

  it('switches to English', () => {
    service.setLocale('en');
    expect(service.t('nav.about')).toBe('About me');
    expect(service.t('projects.notFoundTitle')).toBe('Project not found');
  });

  it('interpolates params', () => {
    expect(service.t('classes.downloadNamed', { name: 'PDF' })).toContain('PDF');
  });

  it('falls back to path when key is missing', () => {
    expect(service.t('missing.key')).toBe('missing.key');
  });
});