import { signal } from '@angular/core';
import type { PedagogicalProject, RecordedClass, TeacherProfile } from '@portifolocris/shared';
import { of } from 'rxjs';
import { FALLBACK_CLASSES } from '@app/core/data-access/sanity/fallback/classes.fallback';
import { FALLBACK_PROJECTS } from '@app/core/data-access/sanity/fallback/projects.fallback';
import { FALLBACK_TEACHER_PROFILE } from '@app/core/data-access/sanity/fallback/teacher-profile.fallback';

export function createContentServiceMock(
  overrides: Partial<{
    projects: PedagogicalProject[];
    classes: RecordedClass[];
    profile: TeacherProfile;
    projectBySlug: PedagogicalProject | null;
  }> = {},
) {
  const projects = overrides.projects ?? FALLBACK_PROJECTS;
  const classes = overrides.classes ?? FALLBACK_CLASSES;
  const profile = overrides.profile ?? FALLBACK_TEACHER_PROFILE;

  return {
    listProjects: jasmine.createSpy('listProjects').and.returnValue(of(projects)),
    listClasses: jasmine.createSpy('listClasses').and.returnValue(of(classes)),
    getTeacherProfile: jasmine.createSpy('getTeacherProfile').and.returnValue(of(profile)),
    getProjectBySlug: jasmine
      .createSpy('getProjectBySlug')
      .and.callFake((slug: string | null) =>
        of(
          slug
            ? (overrides.projectBySlug ?? projects.find((p) => p.slug === slug) ?? null)
            : null,
        ),
      ),
  };
}

export function routerEventsStub() {
  return {
    events: of(),
    url: '/',
    parseUrl: () => ({ fragment: null }),
  };
}

export { signal };