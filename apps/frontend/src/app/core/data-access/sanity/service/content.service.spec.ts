import { TestBed } from '@angular/core/testing';

import { FALLBACK_CLASSES } from '../fallback/classes.fallback';
import { FALLBACK_PROJECTS } from '../fallback/projects.fallback';
import { FALLBACK_TEACHER_PROFILE } from '../fallback/teacher-profile.fallback';
import { ContentService } from './content.service';
import {
  setSanityClientFactoryOverride,
  setSanityProjectIdOverride,
} from '../client/sanity.client';
import type { SanityClassDoc, SanityProfileDoc, SanityProjectDoc } from '../models/sanity.models';

describe('ContentService', () => {
  let fetchSpy: jasmine.Spy;

  afterEach(() => {
    setSanityProjectIdOverride(undefined);
    setSanityClientFactoryOverride(undefined);
    TestBed.resetTestingModule();
  });

  function injectFreshService(): ContentService {
    TestBed.configureTestingModule({
      providers: [{ provide: ContentService, useFactory: () => new ContentService() }],
    });
    return TestBed.inject(ContentService);
  }

  it('uses fallback when sanity is not configured', (done) => {
    setSanityProjectIdOverride('');
    const service = injectFreshService();

    service.listProjects().subscribe((projects) => {
      expect(projects).toBe(FALLBACK_PROJECTS);
      service.listClasses().subscribe((classes) => {
        expect(classes).toBe(FALLBACK_CLASSES);
        service.getTeacherProfile().subscribe((profile) => {
          expect(profile).toBe(FALLBACK_TEACHER_PROFILE);
          service.getProjectBySlug(null).subscribe((project) => {
            expect(project).toBeNull();
            done();
          });
        });
      });
    });
  });

  it('resolves project slug from fallback when offline', (done) => {
    setSanityProjectIdOverride('');
    const service = injectFreshService();
    service.getProjectBySlug(FALLBACK_PROJECTS[0].slug).subscribe((project) => {
      expect(project?.slug).toBe(FALLBACK_PROJECTS[0].slug);
      service.getProjectBySlug('inexistente').subscribe((missing) => {
        expect(missing).toBeNull();
        done();
      });
    });
  });

  describe('with sanity client', () => {
    beforeEach(() => {
      setSanityProjectIdOverride('abc');
      fetchSpy = jasmine.createSpy('fetch');
      setSanityClientFactoryOverride(() => ({ fetch: fetchSpy }) as never);
    });

    const sampleProject = (): SanityProjectDoc => ({
      _id: 'sanity-1',
      slug: 'slug-x',
      title: 'Projeto CMS',
      category: 'ciencias',
      ageRange: '8-10 anos',
      summary: 'Resumo',
      fullNarrative: 'Narrativa',
    });

    it('fetches projects and handles errors', (done) => {
      fetchSpy.and.returnValue(Promise.resolve([sampleProject()]));
      const service = injectFreshService();
      service.listProjects().subscribe((projects) => {
        expect(projects[0].id).toBe('sanity-1');
        fetchSpy.and.returnValue(Promise.reject(new Error('fail')));
        service.listProjects().subscribe((fallback) => {
          expect(fallback).toBe(FALLBACK_PROJECTS);
          done();
        });
      });
    });

    it('returns null on fetch error when slug is absent from fallback', (done) => {
      const service = injectFreshService();
      fetchSpy.and.returnValue(Promise.reject(new Error('fail')));
      service.getProjectBySlug('slug-inexistente').subscribe((fallback) => {
        expect(fallback).toBeNull();
        done();
      });
    });

    it('fetches project by slug', (done) => {
      const service = injectFreshService();
      fetchSpy.and.returnValue(Promise.resolve(null));
      service.getProjectBySlug('missing').subscribe((value) => {
        expect(value).toBeNull();
        fetchSpy.and.returnValue(Promise.resolve(sampleProject()));
        service.getProjectBySlug('slug-x').subscribe((project) => {
          expect(project?.slug).toBe('slug-x');
          fetchSpy.and.returnValue(Promise.reject(new Error('fail')));
          service.getProjectBySlug(FALLBACK_PROJECTS[0].slug).subscribe((fallback) => {
            expect(fallback?.slug).toBe(FALLBACK_PROJECTS[0].slug);
            done();
          });
        });
      });
    });

    it('fetches classes with error fallback', (done) => {
      const classDoc = { ...FALLBACK_CLASSES[0], _id: 'class-1' } as SanityClassDoc;
      fetchSpy.and.returnValue(Promise.resolve([classDoc]));
      const service = injectFreshService();
      service.listClasses().subscribe((classes) => {
        expect(classes[0].id).toBe('class-1');
        fetchSpy.and.returnValue(Promise.reject(new Error('fail')));
        service.listClasses().subscribe((fallback) => {
          expect(fallback).toBe(FALLBACK_CLASSES);
          done();
        });
      });
    });

    it('caches successful profile fetch', (done) => {
      fetchSpy.and.returnValue(Promise.resolve({ name: 'CMS' } as SanityProfileDoc));
      const service = injectFreshService();
      service.getTeacherProfile().subscribe((profile) => {
        expect(profile.name).toBe('CMS');
        service.getTeacherProfile().subscribe((cached) => {
          expect(cached.name).toBe('CMS');
          expect(fetchSpy).toHaveBeenCalledTimes(1);
          done();
        });
      });
    });

    it('falls back when profile document is null', (done) => {
      fetchSpy.and.returnValue(Promise.resolve(null));
      const service = injectFreshService();
      service.getTeacherProfile().subscribe((profile) => {
        expect(profile).toBe(FALLBACK_TEACHER_PROFILE);
        done();
      });
    });

    it('falls back when profile fetch errors', (done) => {
      fetchSpy.and.returnValue(Promise.reject(new Error('fail')));
      const service = injectFreshService();
      service.getTeacherProfile().subscribe((profile) => {
        expect(profile).toBe(FALLBACK_TEACHER_PROFILE);
        done();
      });
    });
  });
});